import { createServerFn } from "@tanstack/react-start";

import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Tables } from "@/integrations/supabase/types";
import { assertAdmin, orderSubmissionSchema, updateOrderSchema } from "@/lib/orders";

export type Order = Tables<"orders">;

async function hashIp(value: string) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(bytes), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export const submitOrder = createServerFn({ method: "POST" })
  .inputValidator((input) => orderSubmissionSchema.parse(input))
  .handler(async ({ data }) => {
    const [{ supabaseAdmin }, { getRequestIP }] = await Promise.all([
      import("@/integrations/supabase/client.server"),
      import("@tanstack/react-start/server"),
    ]);

    const ip = getRequestIP({ xForwardedFor: true }) ?? "unknown";
    const ipHash = await hashIp(ip);
    const since = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const { count, error: countError } = await supabaseAdmin
      .from("order_submission_attempts")
      .select("id", { count: "exact", head: true })
      .eq("ip_hash", ipHash)
      .gte("created_at", since);

    if (countError) {
      console.error("Order rate-limit check failed", countError.message);
      return { ok: false as const, error: "save_failed" as const };
    }
    if ((count ?? 0) >= 5) return { ok: false as const, error: "rate_limit" as const };

    const { data: order, error } = await supabaseAdmin
      .from("orders")
      .insert({
        customer_name: data.customerName,
        business_name: data.businessName ?? "",
        email: data.email,
        phone: data.phone,
        service: data.service,
        temperature_mode: data.temperatureMode,
        item_description: data.itemDescription,
        weight_kg: data.weightKg,
        pickup_address: data.pickupAddress,
        destination_address: data.destinationAddress,
        pickup_date: data.pickupDate,
        customer_notes: data.customerNotes ?? "",
      })
      .select("order_number")
      .single();

    if (error) {
      console.error("Order insert failed", error.message);
      return { ok: false as const, error: "save_failed" as const };
    }

    const { error: attemptError } = await supabaseAdmin.from("order_submission_attempts").insert({ ip_hash: ipHash });
    if (attemptError) console.error("Order rate-limit record failed", attemptError.message);

    return { ok: true as const, orderNumber: order.order_number };
  });

export const getAdminOrders = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<Order[]> => {
    const { data: isAdmin, error: roleError } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (roleError) throw new Error("Administrator role check failed");
    assertAdmin(isAdmin);

    const { data, error } = await context.supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(200);
    if (error) throw new Error("Orders could not be loaded");
    return data;
  });

export const updateAdminOrder = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) => updateOrderSchema.parse(input))
  .handler(async ({ data, context }): Promise<Order> => {
    const { data: isAdmin, error: roleError } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (roleError) throw new Error("Administrator role check failed");
    assertAdmin(isAdmin);

    const { data: order, error } = await context.supabase
      .from("orders")
      .update({ status: data.status, admin_notes: data.adminNotes })
      .eq("id", data.id)
      .select("*")
      .single();
    if (error) throw new Error("Order could not be updated");
    return order;
  });
