export function formatCurrency(amount: number): string {
  const n = Math.round(amount);
  return "Rp" + n.toLocaleString("id-ID");
}

export function discountPercent(price: number, originalPrice: number | null): number {
  if (originalPrice === null || originalPrice <= price) return 0;
  return Math.round((1 - price / originalPrice) * 100);
}
