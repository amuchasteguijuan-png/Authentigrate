import {
  FALLBACK_RESPONSES,
  RESPONSE_GROUPS,
} from "@/data/chatResponses";

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function pickReply(userMessage: string): string {
  const lower = userMessage.toLowerCase();
  const matchingGroups = RESPONSE_GROUPS.filter((g) =>
    g.keywords.some((kw) => lower.includes(kw.toLowerCase())),
  );
  if (matchingGroups.length > 0) {
    const group = pickRandom(matchingGroups);
    return pickRandom(group.responses);
  }
  return pickRandom(FALLBACK_RESPONSES);
}

/** Typing delay in ms based on response length, clamped 600–1800ms. */
export function typingDelayFor(text: string): number {
  const base = 600;
  const perChar = 6;
  return Math.min(1800, base + text.length * perChar);
}
