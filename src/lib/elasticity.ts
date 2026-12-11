// Price elasticity simulation: quantity responds linearly to a % price change.
export function simulateElasticity(input: {
  basePrice: number;
  baseQty: number;
  priceChangePct: number;
  elasticity: number;
}) {
  const { basePrice, baseQty, priceChangePct, elasticity } = input;
  const price = basePrice * (1 + priceChangePct / 100);
  const qtyChangePct = elasticity * priceChangePct;
  const qty = Math.max(0, baseQty * (1 + qtyChangePct / 100));
  const baseRevenue = basePrice * baseQty;
  const revenue = price * qty;
  return {
    price,
    qty,
    qtyChangePct,
    revenue,
    revenueChangePct: baseRevenue === 0 ? 0 : ((revenue - baseRevenue) / baseRevenue) * 100,
  };
}
