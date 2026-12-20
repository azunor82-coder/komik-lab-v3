import type { StatusResponseBody } from '@/lib/types';
import { CLAUDE_MODEL, hasAnthropicKey, hasOpenAIKey, isFreeWriter } from '@/server/config';

export function GET(): Response {
  const body: StatusResponseBody = {
    anthropic: hasAnthropicKey(),
    openai: hasOpenAIKey(),
    pollinations: true,
    demo: process.env.DEMO_MODE === '1',
    free: isFreeWriter(),
    model: CLAUDE_MODEL,
  };
  return Response.json(body);
}
