// Grant sizes are stored in KRW and shown in USD.
// Update the rate here when it drifts; every card follows it.
export const KRW_PER_USD = 1500;

export function usd(krw: number) {
  const v = krw / KRW_PER_USD;
  if (v >= 1_000_000) return `$${(v / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  if (v >= 10_000) return `$${Math.round(v / 1_000)}K`;
  if (v >= 1_000) return `$${(v / 1_000).toFixed(1).replace(/\.0$/, '')}K`;
  return `$${Math.round(v)}`;
}
