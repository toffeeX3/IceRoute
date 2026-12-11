import { describe, expect, it } from "vitest";

import { simulateElasticity } from "@/lib/elasticity";

describe("simulateElasticity", () => {
  it("drops quantity by elasticity x price change and lowers revenue when demand is elastic", () => {
    const r = simulateElasticity({ basePrice: 14000, baseQty: 2500, priceChangePct: 10, elasticity: -1.4 });
    expect(r.price).toBeCloseTo(15400);
    expect(r.qtyChangePct).toBeCloseTo(-14);
    expect(r.qty).toBeCloseTo(2150);
    expect(r.revenue).toBeCloseTo(33_110_000);
    expect(r.revenueChangePct).toBeLessThan(0);
  });

  it("raises revenue on a price increase when demand is inelastic", () => {
    const r = simulateElasticity({ basePrice: 14000, baseQty: 2500, priceChangePct: 10, elasticity: -0.6 });
    expect(r.revenueChangePct).toBeGreaterThan(0);
  });

  it("never returns a negative quantity", () => {
    const r = simulateElasticity({ basePrice: 14000, baseQty: 2500, priceChangePct: 30, elasticity: -4 });
    expect(r.qty).toBe(0);
  });
});
