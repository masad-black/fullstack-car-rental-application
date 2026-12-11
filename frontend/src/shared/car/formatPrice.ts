const usdFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

/** Formats a whole-dollar daily price, e.g. 25 → "$25". */
export function formatPrice(amount: number): string {
  return usdFormatter.format(amount);
}
