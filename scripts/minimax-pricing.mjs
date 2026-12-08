// MiniMax pay-as-you-go pricing page: current LLM table.
// Columns are Input / Output / Prompt caching Read (USD per 1M tokens).
// No cache write price is published, so the input rate is used for cache writes.
export function parseMiniMaxM4Rates(text) {
  const start = text.search(/MiniMax-M4(?![\w.-])/);
  if (start < 0) throw new Error("MiniMax M4 pricing row not found");
  const rest = text.slice(start + "MiniMax-M4".length);
  const next = rest.search(/MiniMax-/);
  const row = next < 0 ? rest : rest.slice(0, next);
  const match = row.match(/^\s*\$([\d.]+)\s*\$([\d.]+)\s*\$([\d.]+)/);
  if (!match) throw new Error("MiniMax M4 prices not found");
  const [input, output, cacheRead] = match.slice(1).map(Number);
  const valid =
    [input, output, cacheRead].every((rate) => Number.isFinite(rate) && rate > 0) &&
    cacheRead < input &&
    input <= output;
  if (!valid) throw new Error("MiniMax M4 prices are invalid");
  return { input, output, cacheWrite: input, cacheRead };
}
