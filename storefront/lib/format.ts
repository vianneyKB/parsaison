export function formatMoney(amount: number, symbol = "$"): string {
  const fixed = Number.isInteger(amount) ? amount.toString() : amount.toFixed(2);
  return `${symbol}${fixed}`;
}
