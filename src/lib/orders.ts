import { z } from "zod";

export const ORDER_SERVICES = ["IceRoute Express", "IceRoute Storage", "IceRoute Packing", "IceRoute Max"] as const;
export const ORDER_STATUSES = ["new", "confirmed", "picked_up", "in_transit", "completed", "cancelled"] as const;

export const orderSubmissionSchema = z.object({
  customerName: z.string().trim().min(2).max(100),
  businessName: z.string().trim().max(100).optional(),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(8).max(20).regex(/^[0-9+() .-]+$/),
  service: z.enum(ORDER_SERVICES),
  temperatureMode: z.enum(["frozen", "chilled"]),
  itemDescription: z.string().trim().min(2).max(300),
  weightKg: z.number().min(0.1).max(1000),
  pickupAddress: z.string().trim().min(5).max(500),
  destinationAddress: z.string().trim().min(5).max(500),
  pickupDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  customerNotes: z.string().trim().max(1000).optional(),
  website: z.string().max(0).optional(),
});

export const updateOrderSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(ORDER_STATUSES),
  adminNotes: z.string().trim().max(2000),
});

export type OrderSubmission = z.infer<typeof orderSubmissionSchema>;
export type UpdateOrderInput = z.infer<typeof updateOrderSchema>;

/** Server functions call this after checking the role stored in user_roles. */
export function assertAdmin(isAdmin: boolean) {
  if (!isAdmin) throw new Error("Forbidden: administrator role required");
}
