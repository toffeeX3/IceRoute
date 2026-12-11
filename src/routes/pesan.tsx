import { Button } from "@/components/ui/button";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, PackagePlus, ShieldCheck } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { formField } from "@/components/site/ContactForm";
import { Block, btnNavy, Card, PageHero } from "@/components/site/ui";
import { useLang } from "@/lib/i18n";
import { ORDER_SERVICES } from "@/lib/orders";
import { submitOrder } from "@/lib/orders.functions";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/pesan")({
  head: () => pageHead("Buat Pesanan", "Pesan layanan cold chain IceRoute Express, Storage, Packing, atau Max untuk kebutuhan bisnis Anda."),
  component: OrderPage,
});

function OrderPage() {
  const { t } = useLang();
  const sendOrder = useServerFn(submitOrder);
  const [busy, setBusy] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    setBusy(true);
    setOrderNumber("");
    try {
      const result = await sendOrder({
        data: {
          customerName: String(values.get("customerName") ?? ""),
          businessName: String(values.get("businessName") ?? ""),
          email: String(values.get("email") ?? ""),
          phone: String(values.get("phone") ?? ""),
          service: String(values.get("service") ?? "") as (typeof ORDER_SERVICES)[number],
          temperatureMode: String(values.get("temperatureMode") ?? "") as "frozen" | "chilled",
          itemDescription: String(values.get("itemDescription") ?? ""),
          weightKg: Number(values.get("weightKg")),
          pickupAddress: String(values.get("pickupAddress") ?? ""),
          destinationAddress: String(values.get("destinationAddress") ?? ""),
          pickupDate: String(values.get("pickupDate") ?? ""),
          customerNotes: String(values.get("customerNotes") ?? ""),
          website: String(values.get("website") ?? ""),
        },
      });
      if (!result.ok) {
        toast.error(
          result.error === "rate_limit"
            ? t("Terlalu banyak pesanan dari jaringan ini. Coba lagi satu jam lagi.", "Too many orders from this network. Please try again in an hour.")
            : t("Pesanan belum tersimpan. Silakan coba lagi.", "Your order was not saved. Please try again."),
        );
        return;
      }
      form.reset();
      setOrderNumber(result.orderNumber);
      toast.success(t("Pesanan berhasil disimpan.", "Your order has been saved."));
    } catch {
      toast.error(t("Periksa kembali isian Anda, lalu coba lagi.", "Check your entries, then try again."));
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <PageHero
        eyebrow={t("Buat Pesanan", "Place an Order")}
        title={t("Barang Anda, tetap dingin sampai tujuan", "Your goods, kept cold all the way")}
        desc={t("Isi detail kiriman atau kebutuhan penyimpanan Anda. Pesanan langsung masuk ke panel admin IceRoute untuk dikelola.", "Enter your shipment or storage details. Your order goes straight to the IceRoute admin panel.")}
      />
      <Block title={t("Detail pesanan", "Order details")} desc={t("Kolom bertanda * wajib diisi. Admin akan meninjau pesanan sebelum jadwal dan biaya dikonfirmasi.", "Fields marked * are required. An admin reviews the order before the schedule and cost are confirmed.")}>
        <div className="grid gap-6 lg:grid-cols-[1.5fr_0.7fr]">
          <Card>
            {orderNumber ? (
              <div role="status" className="mb-6 flex gap-3 rounded-2xl border border-success/30 bg-success/10 p-4">
                <CheckCircle2 className="mt-0.5 size-6 shrink-0 text-success" />
                <div><p className="font-bold">{t("Pesanan sudah tersimpan", "Order saved")}</p><p className="mt-1 text-sm text-muted-foreground">{t("Simpan nomor pesanan Anda:", "Keep your order number:")} <strong className="font-mono text-navy">{orderNumber}</strong></p></div>
              </div>
            ) : null}
            <form onSubmit={onSubmit} className="grid gap-5">
              <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5 text-sm font-medium">{t("Nama lengkap *", "Full name *")}<input name="customerName" required minLength={2} maxLength={100} autoComplete="name" className={formField} placeholder="Sari Wulandari" /></label>
                <label className="grid gap-1.5 text-sm font-medium">{t("Nama usaha", "Business name")}<input name="businessName" maxLength={100} autoComplete="organization" className={formField} placeholder="Dapur Beku Sari" /></label>
                <label className="grid gap-1.5 text-sm font-medium">Email *<input name="email" type="email" required maxLength={255} autoComplete="email" className={formField} placeholder="nama@email.com" /></label>
                <label className="grid gap-1.5 text-sm font-medium">{t("No. WhatsApp *", "WhatsApp number *")}<input name="phone" type="tel" required minLength={8} maxLength={20} autoComplete="tel" className={formField} placeholder="0812-3456-7890" /></label>
                <label className="grid gap-1.5 text-sm font-medium">{t("Layanan *", "Service *")}<select name="service" required className={formField} defaultValue="IceRoute Express">{ORDER_SERVICES.map((service) => <option key={service}>{service}</option>)}</select></label>
                <label className="grid gap-1.5 text-sm font-medium">{t("Mode suhu *", "Temperature mode *")}<select name="temperatureMode" required className={formField} defaultValue="frozen"><option value="frozen">{t("Beku (−18°C)", "Frozen (−18°C)")}</option><option value="chilled">{t("Dingin (2–8°C)", "Chilled (2–8°C)")}</option></select></label>
                <label className="grid gap-1.5 text-sm font-medium">{t("Perkiraan berat (kg) *", "Estimated weight (kg) *")}<input name="weightKg" type="number" required min={0.1} max={1000} step={0.1} className={formField} placeholder="10" /></label>
                <label className="grid gap-1.5 text-sm font-medium">{t("Tanggal jemput / mulai *", "Pickup / start date *")}<input name="pickupDate" type="date" required className={formField} /></label>
              </div>
              <label className="grid gap-1.5 text-sm font-medium">{t("Isi barang *", "Item description *")}<input name="itemDescription" required minLength={2} maxLength={300} className={formField} placeholder={t("mis. 12 paket dimsum ayam vakum", "e.g. 12 vacuum-packed chicken dimsum parcels")} /></label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5 text-sm font-medium">{t("Alamat penjemputan *", "Pickup address *")}<textarea name="pickupAddress" required minLength={5} maxLength={500} rows={3} className={formField} /></label>
                <label className="grid gap-1.5 text-sm font-medium">{t("Alamat tujuan *", "Destination address *")}<textarea name="destinationAddress" required minLength={5} maxLength={500} rows={3} className={formField} /></label>
              </div>
              <label className="grid gap-1.5 text-sm font-medium">{t("Catatan untuk admin", "Notes for the admin")}<textarea name="customerNotes" maxLength={1000} rows={3} className={formField} placeholder={t("Waktu jemput yang diinginkan, kebutuhan kemasan, atau informasi lain…", "Preferred pickup time, packaging needs, or other information…")} /></label>
              <Button type="submit" disabled={busy} className={btnNavy + " justify-self-start disabled:opacity-60"}><PackagePlus className="size-4" />{busy ? t("Menyimpan…", "Saving…") : t("Kirim Pesanan", "Submit Order")}</Button>
            </form>
          </Card>
          <div className="space-y-4">
            <Card className="bg-navy text-primary-foreground"><ShieldCheck className="size-7 text-sky" /><h3 className="mt-4 text-lg font-bold">{t("Data Anda terlindungi", "Your data is protected")}</h3><p className="mt-2 text-sm text-primary-foreground/80">{t("Detail pesanan hanya dapat dilihat dan dikelola oleh admin yang sudah masuk.", "Order details can only be viewed and managed by a signed-in administrator.")}</p></Card>
            <Card><h3 className="font-bold">{t("Apa yang terjadi berikutnya?", "What happens next?")}</h3><ol className="mt-3 space-y-3 text-sm text-muted-foreground"><li>1. {t("Admin meninjau detail dan kebutuhan suhu.", "An admin reviews the details and temperature needs.")}</li><li>2. {t("Jadwal serta biaya dikonfirmasi kepada Anda.", "The schedule and cost are confirmed with you.")}</li><li>3. {t("Status pesanan diperbarui di panel admin.", "The order status is updated in the admin panel.")}</li></ol></Card>
          </div>
        </div>
      </Block>
    </>
  );
}
