import type { ScriptResponseBody } from '@/lib/types';
import { generateScript } from '@/core/claude';
import { demoScript } from '@/core/demo';
import { generateScriptFree } from '@/core/free-writer';
import { normalizeScript } from '@/core/normalize';
import { getAnthropic } from '@/server/anthropic';
import { CLAUDE_MODEL, isFreeWriter } from '@/server/config';
import { checkAccess, errorResponse, readJson } from '@/server/http';
import { parseComicRequest } from '@/server/validate';

export async function POST(request: Request): Promise<Response> {
  try {
    checkAccess(request);
    const comicRequest = parseComicRequest(await readJson(request));
    const free = isFreeWriter();
    const demo = process.env.DEMO_MODE === '1';
    const raw = demo
      ? demoScript(comicRequest)
      : free
        ? await generateScriptFree(comicRequest, { apiKey: process.env.POLLINATIONS_API_KEY })
        : await generateScript(getAnthropic(), CLAUDE_MODEL, comicRequest);
    const body: ScriptResponseBody = {
      script: normalizeScript(raw, comicRequest.panelCount),
      demo,
    };
    return Response.json(body);
  } catch (error) {
    return errorResponse(error);
  }
}
