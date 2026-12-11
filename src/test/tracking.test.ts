import { describe, expect, it } from "vitest";

import { findShipment, SHIPMENTS } from "@/lib/tracking";

describe("findShipment", () => {
  it("finds every sample tracking number, ignoring case and spaces", () => {
    for (const s of SHIPMENTS) {
      expect(findShipment(`  ${s.resi.toLowerCase()} `)?.resi).toBe(s.resi);
    }
  });

  it("returns nothing for an unknown tracking number", () => {
    expect(findShipment("ICR-0000-0000")).toBeUndefined();
  });

  it("flags a shipment only when a reading leaves its temperature band", () => {
    for (const s of SHIPMENTS) {
      const out = s.temps.some((p) => p.c < s.band.min || p.c > s.band.max);
      expect(s.alert).toBe(out);
    }
  });
});
