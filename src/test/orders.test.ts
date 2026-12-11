import { describe, expect, it } from "vitest";

import { assertAdmin, orderSubmissionSchema } from "@/lib/orders";

const validOrder = {
  customerName: "Sari Wulandari",
  businessName: "Dapur Beku Sari",
  email: "sari@example.com",
  phone: "0812-3456-7890",
  service: "IceRoute Packing",
  temperatureMode: "frozen",
  itemDescription: "12 paket dimsum",
  weightKg: 8,
  pickupAddress: "Cakung, Jakarta Timur",
  destinationAddress: "Beji, Depok",
  pickupDate: "2026-12-10",
  customerNotes: "Jemput pagi",
  website: "",
} as const;

describe("customer order rules", () => {
  it("accepts the renamed IceRoute Packing and IceRoute Max services", () => {
    expect(orderSubmissionSchema.parse(validOrder).service).toBe("IceRoute Packing");
    expect(orderSubmissionSchema.parse({ ...validOrder, service: "IceRoute Max" }).service).toBe("IceRoute Max");
  });

  it("rejects an order above the 1,000 kg submission limit", () => {
    expect(orderSubmissionSchema.safeParse({ ...validOrder, weightKg: 1000.1 }).success).toBe(false);
  });
});

describe("administrator permission rule", () => {
  it("allows admins and rejects non-admins", () => {
    expect(() => assertAdmin(true)).not.toThrow();
    expect(() => assertAdmin(false)).toThrow("Forbidden");
  });
});
