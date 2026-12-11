import { Button } from "@/components/ui/button";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ClipboardList, ExternalLink, LogOut, PackageCheck, RefreshCw, Search, ShieldAlert } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import { formField } from "@/components/site/ContactForm";
import { Logo } from "@/components/site/Navbar";
import { SimBadge } from "@/components/site/ui";
import { supabase } from "@/integrations/supabase/client";
import { useLang } from "@/lib/i18n";
import { ORDER_STATUSES } from "@/lib/orders";
import { getAdminOrders, updateAdminOrder, type Order } from "@/lib/orders.functions";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => pageHead("Panel Admin", "Kelola pesanan pelanggan, status pengiriman, dan catatan operasional IceRoute."),
  component: AdminPage,
});

type OrderStatus = Order["status"];
type Translator = (id: string, en: string) => string;

function statusText(status: OrderStatus, t: Translator) {
  const labels: Record<OrderStatus, string> = {
    new: t("Baru", "New"),
    confirmed: t("Dikonfirmasi", "Confirmed"),
    picked_up: t("Sudah dijemput", "Picked up"),
    in_transit: t("Dalam perjalanan", "In transit"),
    completed: t("Selesai", "Completed"),
    cancelled: t("Dibatalkan", "Cancelled"),
  };
  return labels[status];
}

function statusClass(status: OrderStatus) {
  const styles: Record<OrderStatus, string> = {
    new: "bg-sky-soft text-navy",
    confirmed: "bg-accent text-accent-foreground",
    picked_up: "bg-cta/20 text-cta-foreground",
    in_transit: "bg-navy text-primary-foreground",
    completed: "bg-success/15 text-success",
    cancelled: "bg-destructive/10 text-destructive",
  };
  return styles[status];
}

function formatDate(value: string, lang: string, withTime = false) {
  return new Intl.DateTimeFormat(lang === "en" ? "en-GB" : "id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
    timeZone: "Asia/Jakarta",
  }).format(new Date(value));
}

function AdminPage() {
  const { lang, t } = useLang();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const updateOrder = useServerFn(updateAdminOrder);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | OrderStatus>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draftStatus, setDraftStatus] = useState<OrderStatus>("new");
  const [draftNotes, setDraftNotes] = useState("");

  const ordersQuery = useQuery({
    queryKey: ["admin-orders"],
    queryFn: () => getAdminOrders(),
    retry: false,
  });
  const orders = useMemo(() => ordersQuery.data ?? [], [ordersQuery.data]);
  const selected = orders.find((order) => order.id === selectedId) ?? null;

  useEffect(() => {
    if (!selected) return;
    setDraftStatus(selected.status);
    setDraftNotes(selected.admin_notes);
  }, [selected]);

  const mutation = useMutation({
    mutationFn: (input: { id: string; status: OrderStatus; adminNotes: string }) => updateOrder({ data: input }),
    onSuccess: (updated) => {
      queryClient.setQueryData<Order[]>(["admin-orders"], (current) => current?.map((order) => order.id === updated.id ? updated : order) ?? []);
      toast.success(t("Status dan catatan pesanan tersimpan.", "Order status and notes saved."));
    },
    onError: () => toast.error(t("Perubahan belum tersimpan. Silakan coba lagi.", "The change was not saved. Please try again.")),
  });

  const filtered = orders.filter((order) => {
    if (statusFilter !== "all" && order.status !== statusFilter) return false;
    const haystack = `${order.order_number} ${order.customer_name} ${order.business_name} ${order.email}`.toLowerCase();
    return haystack.includes(search.trim().toLowerCase());
  });

  function chooseOrder(order: Order) {
    setSelectedId(order.id);
    setDraftStatus(order.status);
    setDraftNotes(order.admin_notes);
  }

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    await navigate({ to: "/auth", replace: true });
  }

  return (
    <div className="min-h-screen bg-ice">
      <header className="border-b border-border bg-background">
        <div className="container-x flex min-h-20 flex-wrap items-center justify-between gap-4 py-4">
          <div className="flex items-center gap-4"><Logo /><span className="hidden rounded-full bg-sky-soft px-3 py-1 text-xs font-bold text-navy sm:inline-flex">Admin</span></div>
          <div className="flex items-center gap-2">
            <Link to="/" className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold text-navy hover:bg-sky-soft"><ExternalLink className="size-4" />{t("Lihat website", "View website")}</Link>
            <Button variant="outline" type="button" onClick={() => void signOut()} className="inline-flex items-center gap-2 rounded-full bg-navy px-4 py-2 text-sm font-semibold text-primary-foreground btn-press"><LogOut className="size-4" />{t("Keluar", "Sign out")}</Button>
          </div>
        </div>
      </header>

      <main className="container-x min-w-0 py-8 sm:py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="font-mono text-xs uppercase tracking-[0.2em] text-ring">IceRoute Operations</p><h1 className="mt-2 text-3xl font-extrabold text-navy sm:text-4xl">{t("Kelola pesanan", "Manage orders")}</h1><p className="mt-2 text-sm text-muted-foreground">{t("Tinjau pesanan masuk, perbarui status, dan simpan catatan untuk tim.", "Review incoming orders, update statuses, and save notes for the team.")}</p></div>
          <Button variant="outline" type="button" onClick={() => void ordersQuery.refetch()} className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-navy hover:bg-sky-soft"><RefreshCw className={ordersQuery.isFetching ? "size-4 animate-spin" : "size-4"} />{t("Muat ulang", "Refresh")}</Button>
        </div>

        {ordersQuery.isPending ? <div className="mt-10 rounded-2xl border border-border bg-card p-10 text-center text-sm text-muted-foreground">{t("Memuat pesanan…", "Loading orders…")}</div> : null}
        {ordersQuery.isError ? (
          <div className="mt-10 rounded-2xl border border-destructive/30 bg-card p-8 text-center"><ShieldAlert className="mx-auto size-10 text-destructive" /><h2 className="mt-4 text-xl font-bold">{t("Akses admin tidak tersedia", "Administrator access unavailable")}</h2><p className="mt-2 text-sm text-muted-foreground">{t("Akun ini tidak memiliki peran admin atau sesi perlu dimuat ulang.", "This account does not have the admin role, or the session needs to be refreshed.")}</p></div>
        ) : null}

        {ordersQuery.isSuccess ? (
          <>
            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              {[
                { label: t("Pesanan baru", "New orders"), value: orders.filter((order) => order.status === "new").length },
                { label: t("Sedang diproses", "In progress"), value: orders.filter((order) => !["completed", "cancelled"].includes(order.status)).length },
                { label: t("Selesai", "Completed"), value: orders.filter((order) => order.status === "completed").length },
              ].map((stat) => <div key={stat.label} className="card-lift rounded-2xl border border-border bg-card p-5 shadow-soft"><p className="text-3xl font-extrabold text-navy">{stat.value}</p><p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>{orders.some((order) => order.is_simulation) ? <SimBadge className="mt-2" /> : null}</div>)}
            </div>

            <section className="mt-6 rounded-2xl border border-border bg-card shadow-soft">
              <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between">
                <label className="relative block w-full sm:max-w-sm"><span className="sr-only">{t("Cari pesanan", "Search orders")}</span><Search className="pointer-events-none absolute left-3.5 top-3 size-4 text-muted-foreground" /><input value={search} onChange={(event) => setSearch(event.target.value)} className={formField + " pl-10"} placeholder={t("Nomor, nama, usaha, atau email…", "Number, name, business, or email…")} /></label>
                <label className="flex items-center gap-2 text-sm font-medium"><span>{t("Status", "Status")}</span><select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value as "all" | OrderStatus)} className={formField + " w-auto"}><option value="all">{t("Semua status", "All statuses")}</option>{ORDER_STATUSES.map((status) => <option key={status} value={status}>{statusText(status, t)}</option>)}</select></label>
              </div>
              <div className="relative overflow-x-auto">
                <table className="w-full min-w-[850px] text-left text-sm">
                  <thead className="bg-sky-soft text-xs uppercase tracking-wider text-navy"><tr><th className="px-5 py-3">{t("Pesanan", "Order")}</th><th className="px-5 py-3">{t("Pelanggan", "Customer")}</th><th className="px-5 py-3">{t("Layanan", "Service")}</th><th className="px-5 py-3">{t("Tanggal jemput", "Pickup date")}</th><th className="px-5 py-3">Status</th><th className="px-5 py-3"><span className="sr-only">{t("Kelola", "Manage")}</span></th></tr></thead>
                  <tbody>
                    {filtered.map((order) => (
                      <tr key={order.id} className={selectedId === order.id ? "border-t border-border bg-sky-soft/60" : "border-t border-border hover:bg-sky-soft/40"}>
                        <td className="px-5 py-4"><div className="flex items-center gap-2"><span className="font-mono text-xs font-bold text-navy">{order.order_number}</span>{order.is_simulation ? <SimBadge /> : null}</div><p className="mt-1 text-xs text-muted-foreground">{formatDate(order.created_at, lang, true)}</p></td>
                        <td className="px-5 py-4"><p className="font-semibold">{order.customer_name}</p><p className="text-xs text-muted-foreground">{order.business_name || order.email}</p></td>
                        <td className="px-5 py-4"><p>{order.service}</p><p className="text-xs text-muted-foreground">{Number(order.weight_kg)} kg · {order.temperature_mode === "frozen" ? t("Beku", "Frozen") : t("Dingin", "Chilled")}</p></td>
                        <td className="px-5 py-4">{formatDate(order.pickup_date, lang)}</td>
                        <td className="px-5 py-4"><span className={"inline-flex rounded-full px-2.5 py-1 text-xs font-bold " + statusClass(order.status)}>{statusText(order.status, t)}</span></td>
                        <td className="px-5 py-4"><Button variant="outline" type="button" onClick={() => chooseOrder(order)} className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-bold text-navy hover:bg-sky-soft">{t("Kelola", "Manage")}</Button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filtered.length === 0 ? <p className="p-10 text-center text-sm text-muted-foreground">{t("Tidak ada pesanan yang cocok dengan pencarian atau filter.", "No orders match this search or filter.")}</p> : null}
              </div>
            </section>

            {selected ? (
              <section className="mt-6 grid gap-6 rounded-2xl border border-border bg-card p-5 shadow-soft lg:grid-cols-[1fr_0.8fr] lg:p-7">
                <div>
                  <div className="flex flex-wrap items-center gap-3"><ClipboardList className="size-6 text-ring" /><h2 className="text-xl font-bold text-navy">{selected.order_number}</h2>{selected.is_simulation ? <SimBadge /> : null}</div>
                  <dl className="mt-5 grid gap-x-6 gap-y-4 text-sm sm:grid-cols-2">
                    {[
                      [t("Nama pelanggan", "Customer name"), selected.customer_name],
                      [t("Nama usaha", "Business name"), selected.business_name || "—"],
                      ["Email", selected.email],
                      [t("Telepon", "Phone"), selected.phone],
                      [t("Barang", "Items"), selected.item_description],
                      [t("Berat dan suhu", "Weight and temperature"), `${Number(selected.weight_kg)} kg · ${selected.temperature_mode}`],
                      [t("Alamat jemput", "Pickup address"), selected.pickup_address],
                      [t("Alamat tujuan", "Destination address"), selected.destination_address],
                    ].map(([label, value]) => <div key={label}><dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</dt><dd className="mt-1 break-words">{value}</dd></div>)}
                  </dl>
                  <div className="mt-5 rounded-xl bg-sky-soft p-4 text-sm"><p className="text-xs font-semibold uppercase tracking-wider text-navy">{t("Catatan pelanggan", "Customer notes")}</p><p className="mt-1 text-muted-foreground">{selected.customer_notes || "—"}</p></div>
                </div>
                <form onSubmit={(event) => { event.preventDefault(); mutation.mutate({ id: selected.id, status: draftStatus, adminNotes: draftNotes }); }} className="grid content-start gap-4 rounded-2xl bg-ice p-5">
                  <h3 className="font-bold text-navy">{t("Perbarui pesanan", "Update order")}</h3>
                  <label className="grid gap-1.5 text-sm font-medium">Status<select value={draftStatus} onChange={(event) => setDraftStatus(event.target.value as OrderStatus)} className={formField}>{ORDER_STATUSES.map((status) => <option key={status} value={status}>{statusText(status, t)}</option>)}</select></label>
                  <label className="grid gap-1.5 text-sm font-medium">{t("Catatan internal admin", "Internal admin notes")}<textarea value={draftNotes} onChange={(event) => setDraftNotes(event.target.value)} maxLength={2000} rows={6} className={formField} placeholder={t("Kurir, jadwal, biaya, atau tindak lanjut…", "Courier, schedule, cost, or follow-up…")} /></label>
                  <Button type="submit" disabled={mutation.isPending} className="inline-flex items-center justify-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-bold text-primary-foreground btn-press disabled:opacity-60"><PackageCheck className="size-4" />{mutation.isPending ? t("Menyimpan…", "Saving…") : t("Simpan Perubahan", "Save Changes")}</Button>
                </form>
              </section>
            ) : (
              <div className="mt-6 rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">{t("Pilih tombol Kelola pada satu pesanan untuk melihat detail dan memperbarui status.", "Choose Manage on an order to see its details and update its status.")}</div>
            )}
          </>
        ) : null}
      </main>
    </div>
  );
}
