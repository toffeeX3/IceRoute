import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, CheckCircle2, Circle, Search, Truck } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { SimpleLine } from "@/components/site/Charts";
import { formField } from "@/components/site/ContactForm";
import { Block, Card, PageHero, SimBadge } from "@/components/site/ui";
import { useLang } from "@/lib/i18n";
import { pageHead } from "@/lib/seo";
import { findShipment, SHIPMENTS } from "@/lib/tracking";
import trackingHeroImg from "@/assets/perjalanan.jpeg";

export const Route = createFileRoute("/lacak-pengiriman")({
  validateSearch: (search: Record<string, unknown>): { resi?: string } => {
    const r = search["resi"];
    return typeof r === "string" && r.length > 0 ? { resi: r.slice(0, 30) } : {};
  },
  head: () => pageHead("Lacak Pengiriman", "Masukkan nomor resi IceRoute untuk melihat status kiriman dan grafik suhu selama perjalanan."),
  component: Page,
});

function Page() {
  const { t, lang } = useLang();
  const { resi } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [value, setValue] = useState(resi ?? "");

  useEffect(() => {
    setValue(resi ?? "");
  }, [resi]);

  const shipment = resi ? findShipment(resi) : undefined;

  function go(next: string) {
    const q = next.trim();
    void navigate({ to: ".", search: q ? { resi: q } : {} });
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    go(value);
  }

  return (
    <>
      <section
        className="relative isolate overflow-hidden bg-navy-gradient text-primary-foreground"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(10, 28, 56, 0.88) 0%, rgba(10, 28, 56, 0.62) 55%, rgba(10, 28, 56, 0.35) 100%), url(${trackingHeroImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center 30%",
        }}
      >
        <div className="hero-in container-x py-16 sm:py-20">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky">
            {t("Lacak Pengiriman", "Track Shipment")}
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold sm:text-5xl">
            {t("Di mana paket saya, dan berapa suhunya?", "Where is my parcel, and how cold is it?")}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-primary-foreground/85 sm:text-lg">
            {t("Masukkan nomor resi untuk melihat perjalanan paket dan catatan suhunya.", "Enter a tracking number to see your parcel's journey and its temperature log.")}
          </p>
        </div>
      </section>

      <Block title={t("Masukkan nomor resi", "Enter a tracking number")}>
        <Card className="max-w-3xl">
          <form onSubmit={onSubmit} className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
            <label className="sr-only" htmlFor="resi">{t("Nomor resi", "Tracking number")}</label>
            <input id="resi" value={value} onChange={(e) => setValue(e.target.value)} maxLength={30} placeholder="ICR-2611-0042" className={formField + " font-mono uppercase"} />
            <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-navy px-7 py-3 text-sm font-bold text-primary-foreground btn-press hover:bg-navy/90">
              <Search className="size-4" /> {t("Lacak", "Track")}
            </button>
          </form>
          <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
            <span className="text-muted-foreground">{t("Contoh resi:", "Sample numbers:")}</span>
            {SHIPMENTS.map((s) => (
              <button key={s.resi} type="button" onClick={() => go(s.resi)} className="rounded-full border border-border bg-sky-soft px-3 py-1 font-mono text-xs font-medium text-navy transition hover:-translate-y-0.5 hover:border-navy active:scale-95">
                {s.resi}
              </button>
            ))}
            <SimBadge />
          </div>
        </Card>

        {resi && !shipment ? (
          <Card className="mt-6 max-w-3xl border-destructive/40">
            <p role="alert" className="font-semibold">{t("Nomor resi tidak ditemukan.", "Tracking number not found.")}</p>
            <p className="mt-1 text-sm text-muted-foreground">{t("Periksa kembali penulisannya atau coba salah satu contoh resi di atas.", "Check the number or try one of the sample numbers above.")}</p>
          </Card>
        ) : null}

        {shipment ? (
          <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_1.3fr]">
            <Card>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-mono text-lg font-bold" data-testid="resi-title">{shipment.resi}</h4>
                <SimBadge />
              </div>
              <p className={"mt-3 inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-bold " + (shipment.status === "delivered" ? "bg-success/15 text-success" : "bg-sky-soft text-navy")}>
                {shipment.status === "delivered" ? <CheckCircle2 className="size-4" /> : <Truck className="size-4" />}
                {shipment.status === "delivered" ? t("Terkirim", "Delivered") : t("Dalam perjalanan", "In transit")}
              </p>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div><dt className="text-xs text-muted-foreground">{t("Layanan", "Service")}</dt><dd className="font-semibold">{shipment.service}</dd></div>
                <div><dt className="text-xs text-muted-foreground">{t("Jenis suhu", "Temperature class")}</dt><dd className="font-semibold">{shipment.mode === "frozen" ? t("Beku (≤ −15°C)", "Frozen (≤ −15°C)") : t("Dingin (2–8°C)", "Chilled (2–8°C)")}</dd></div>
                <div><dt className="text-xs text-muted-foreground">{t("Asal", "From")}</dt><dd className="font-semibold">{shipment.from[lang === "en" ? 1 : 0]}</dd></div>
                <div><dt className="text-xs text-muted-foreground">{t("Tujuan", "To")}</dt><dd className="font-semibold">{shipment.to[lang === "en" ? 1 : 0]}</dd></div>
              </dl>
              <h4 className="mt-6 font-bold">{t("Timeline status", "Status timeline")}</h4>
              <ol className="mt-3">
                {shipment.events.map((ev, i) => (
                  <li key={ev.time} className="relative flex gap-3 pb-5 last:pb-0">
                    {i < shipment.events.length - 1 ? <span className="absolute left-[9px] top-5 h-full w-0.5 bg-border" /> : null}
                    {ev.done ? <CheckCircle2 className="relative z-10 size-5 shrink-0 bg-card text-success" /> : <Circle className="relative z-10 size-5 shrink-0 bg-card text-muted-foreground" />}
                    <div className={ev.done ? "" : "text-muted-foreground"}>
                      <p className="text-sm font-semibold">{lang === "en" ? ev.en : ev.id}</p>
                      <p className="font-mono text-xs text-muted-foreground">{ev.time}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Card>

            <Card>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-bold">{t("Grafik suhu selama perjalanan (°C)", "Temperature during transit (°C)")}</h4>
                <SimBadge />
              </div>
              <div className="mt-4">
                <SimpleLine
                  data={shipment.temps}
                  x="t"
                  lines={[{ key: "c", label: t("Suhu", "Temperature"), color: "var(--chart-2)" }]}
                  band={{ y1: shipment.band.min, y2: shipment.band.max }}
                  domain={shipment.mode === "frozen" ? [-26, -10] : [0, 10]}
                  unit="°"
                  height={320}
                />
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                {t("Area biru muda adalah rentang suhu aman", "The light blue area is the safe temperature range")} ({shipment.band.min}°C {t("s.d.", "to")} {shipment.band.max}°C).
              </p>
              {shipment.alert ? (
                <p className="mt-3 flex gap-2 rounded-xl bg-cta/20 p-3 text-sm font-medium">
                  <AlertTriangle className="mt-0.5 size-4 shrink-0" />
                  {t("Suhu sempat keluar dari rentang aman selama kurang dari 30 menit. Produk tetap beku saat diterima; kejadian ini tercatat dan pelanggan mendapat potongan ongkir 50%.", "Temperature briefly left the safe range for under 30 minutes. The product was still frozen on receipt; the event was logged and the customer received 50% off shipping.")}
                </p>
              ) : (
                <p className="mt-3 flex gap-2 rounded-xl bg-success/15 p-3 text-sm font-medium">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" />
                  {t("Suhu berada dalam rentang aman sepanjang perjalanan.", "Temperature stayed within the safe range throughout the journey.")}
                </p>
              )}
            </Card>
          </div>
        ) : null}
      </Block>
    </>
  );
}
