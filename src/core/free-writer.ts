import { z } from 'zod';

import type { ComicRequest } from '@/lib/types';

import { SCRIPT_SYSTEM, scriptUserPrompt } from './claude';
import { timeoutSignal, UserFacingError } from './errors';
import { BubbleKindSchema, BubblePositionSchema, ComicScriptSchema, type ComicScriptOutput } from './schema';

// Free story writer: Pollinations' OpenAI-compatible text endpoint, no API key needed.
// Used when there is no Anthropic key, so the app writes real stories for free.
// Quality is lower than Claude and free models drift from the schema, so the
// reply is repaired before it is validated.

export const DEFAULT_FREE_TEXT_URL = 'https://text.pollinations.ai/openai';
/** With a (free) key from enter.pollinations.ai requests go to the gateway. */
export const KEYED_FREE_TEXT_URL = 'https://gen.pollinations.ai/v1/chat/completions';
export const DEFAULT_FREE_TEXT_MODEL = 'openai';

const JSON_RULES = `

Reply with ONE JSON object and nothing else: no markdown fences, no explanation.
It must match this JSON Schema exactly (use null for an empty caption or sfx):
${JSON.stringify(z.toJSONSchema(ComicScriptSchema))}`;

export interface FreeWriterOptions {
  url?: string;
  model?: string;
  /** Optional Pollinations token for higher rate limits. */
  apiKey?: string;
}

export async function generateScriptFree(
  req: ComicRequest,
  options: FreeWriterOptions = {}
): Promise<ComicScriptOutput> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (options.apiKey) headers.Authorization = `Bearer ${options.apiKey}`;

  let res: Response;
  try {
    res = await fetch(options.url || (options.apiKey ? KEYED_FREE_TEXT_URL : DEFAULT_FREE_TEXT_URL), {
      method: 'POST',
      headers,
      signal: timeoutSignal(150_000),
      body: JSON.stringify({
        model: options.model || DEFAULT_FREE_TEXT_MODEL,
        messages: [
          { role: 'system', content: SCRIPT_SYSTEM + JSON_RULES },
          { role: 'user', content: scriptUserPrompt(req) },
        ],
        response_format: { type: 'json_object' },
        private: true,
      }),
    });
  } catch {
    throw new UserFacingError(
      'Tidak dapat menghubungi penulis cerita percuma. Semak internet dan cuba lagi.',
      502
    );
  }
  if (res.status === 401 || res.status === 402 || res.status === 403) {
    throw new UserFacingError(
      options.apiKey
        ? 'Kunci Pollinations ditolak. Semak kunci dalam Tetapan.'
        : 'Penulis cerita percuma kini perlukan kunci Pollinations (percuma). Dapatkan di enter.pollinations.ai dan masukkan dalam Tetapan.',
      res.status
    );
  }
  if (res.status === 429) {
    throw new UserFacingError('Penulis cerita percuma sedang sibuk. Tunggu sebentar dan cuba lagi.', 429);
  }
  if (!res.ok) {
    throw new UserFacingError(`Penulis cerita percuma gagal (status ${res.status}). Cuba lagi.`, 502);
  }

  const data = (await res.json().catch(() => null)) as {
    choices?: { message?: { content?: string } }[];
  } | null;
  const raw = parseJsonObject(data?.choices?.[0]?.message?.content ?? '');
  const parsed = ComicScriptSchema.safeParse(repairScript(raw));
  if (!parsed.success) {
    throw new UserFacingError('Penulis cerita percuma memulangkan skrip yang tidak lengkap. Cuba lagi.', 502);
  }
  return parsed.data;
}

/** Takes the first {...} block, so stray fences or prose around the JSON do not matter. */
export function parseJsonObject(text: string): unknown {
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  if (start < 0 || end <= start) return null;
  try {
    return JSON.parse(text.slice(start, end + 1));
  } catch {
    return null;
  }
}

const str = (v: unknown, fallback = ''): string =>
  typeof v === 'string' ? v : v == null ? fallback : String(v);
const optStr = (v: unknown): string | null => (typeof v === 'string' && v.trim() ? v : null);
const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const obj = (v: unknown): Record<string, unknown> =>
  v && typeof v === 'object' ? (v as Record<string, unknown>) : {};

/** Fills missing fields and maps unknown enum values so a nearly-right reply still passes. */
export function repairScript(raw: unknown): unknown {
  if (!raw || typeof raw !== 'object') return raw;
  const s = obj(raw);
  return {
    title: str(s.title, 'Komik'),
    synopsis: str(s.synopsis),
    setting: str(s.setting),
    characters: arr(s.characters).map((c) => ({
      name: str(obj(c).name),
      appearance: str(obj(c).appearance),
    })),
    panels: arr(s.panels).map((p) => {
      const q = obj(p);
      return {
        scene: str(q.scene),
        imagePrompt: str(q.imagePrompt ?? q.image_prompt ?? q.scene),
        characters: arr(q.characters).map((n) => str(n)),
        wide: q.wide === true,
        caption: optStr(q.caption),
        sfx: optStr(q.sfx),
        dialogue: arr(q.dialogue).map((d) => {
          const e = obj(d);
          const kind = BubbleKindSchema.safeParse(e.kind);
          const position = BubblePositionSchema.safeParse(e.position);
          return {
            speaker: str(e.speaker, 'Narrator'),
            text: str(e.text),
            kind: kind.success ? kind.data : 'speech',
            position: position.success ? position.data : 'top',
          };
        }),
      };
    }),
  };
}
