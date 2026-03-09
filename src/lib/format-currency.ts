/**
 * Formats a number for finance display:
 * - Uses comma as thousands separator (e.g. 1,234.56, 25,000.00)
 * - Uses k / M / B only for very large numbers (e.g. 150k, 2.5M, 1.1B)
 */
export function formatFinanceAmount(value: number): string {
  const abs = Math.abs(value);
  const sign = value < 0 ? "−" : "";

  if (abs >= 1_000_000_000) {
    return `${sign}${(abs / 1_000_000_000).toFixed(1)}B`;
  }
  if (abs >= 1_000_000) {
    return `${sign}${(abs / 1_000_000).toFixed(1)}M`;
  }
  if (abs >= 10_000) {
    return `${sign}${(abs / 1_000).toFixed(1)}k`;
  }

  return `${sign}${abs.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
