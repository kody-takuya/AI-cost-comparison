// Amazon Ergo pricing page: Standard tier, Global cross-Region inference row.
// Columns are Input / Output / Cache read / Cache write (30 minutes).
// US cross-Region inference costs 10% more and is not used here.
export function parseAmazonErgoRates(text) {
  const header = text.search(/Input\s*Output\s*Cache read\s*Cache write/i);
  if (header < 0) throw new Error("Amazon Ergo pricing table not found");
  const table = text.slice(header);
  const standard = table.search(/\bStandard\b/);
  if (standard < 0) throw new Error("Amazon Ergo Standard pricing not found");
  const flex = table.indexOf("Flex", standard);
  const section = table.slice(standard, flex < 0 ? undefined : flex);
  const match = section.match(
    /Global Cross-?region Inference\s*\$([\d.]+)\s*\$([\d.]+)\s*\$([\d.]+)\s*\$([\d.]+)/i,
  );
  if (!match) throw new Error("Amazon Ergo Global Standard prices not found");
  const [input, output, cacheRead, cacheWrite] = match.slice(1).map(Number);
  const valid =
    [input, output, cacheRead, cacheWrite].every((rate) => Number.isFinite(rate) && rate > 0) &&
    cacheRead < input &&
    input <= cacheWrite &&
    input <= output;
  if (!valid) throw new Error("Amazon Ergo prices are invalid");
  return { input, output, cacheWrite, cacheRead };
}
