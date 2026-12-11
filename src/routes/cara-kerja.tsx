import { createFileRoute } from "@tanstack/react-router";
import { ChevronRight, ClipboardCheck, Factory, Home, PackageOpen, Snowflake, Store, Thermometer, Truck, Warehouse } from "lucide-react";

import { SimpleBar, SimpleLine } from "@/components/site/Charts";
import { AnchorHeading, Block, Card, PageHero, SimBadge, Stat, Timeline } from "@/components/site/ui";
import { useLang } from "@/lib/i18n";
import { pageHead } from "@/lib/seo";
import caraKerjaHeroImg from "@/assets/cara-kerja.jpeg";

export const Route = createFileRoute("/cara-kerja")({
  head: () => pageHead("Cara Kerja", "Alur layanan IceRoute dari pemesanan sampai serah terima, rantai pasok, kapasitas, dan pengendalian kualitas suhu."),
  component: Page,
});

function Page() {
  const { t } = useLang();
  const chain = [
    { Icon: Factory, h: t("Pemasok bahan", "Raw suppliers"), d: t("Daging, ikan, tepung, kemasan", "Meat, fish, flour, packaging") },
    { Icon: Home, h: t("Produsen UMKM", "MSME producer"), d: t("Produksi & pembekuan awal", "Production & initial freezing") },
    { Icon: Truck, h: t("Jemput", "Pickup"), d: t("Motor boks / van reefer", "Box bike / reefer van") },
    { Icon: Warehouse, h: t("Hub Cakung", "Cakung hub"), d: t("Sortir, simpan, kemas", "Sort, store, pack") },
    { Icon: Snowflake, h: t("Antar", "Delivery"), d: t("Last mile / antarkota", "Last mile / intercity") },
    { Icon: Store, h: t("Pelanggan", "Customer"), d: t("Konsumen, toko, horeka", "Consumers, shops, horeca") },
  ];
  const months = ["Jun", "Jul", "Agu", "Sep", "Okt", "Nov"];
  const ontime = [96.1, 96.8, 97.4, 98.0, 98.3, 98.6].map((v, i) => ({ bulan: months[i] ?? "", v }));
  const cost = [14800, 14100, 13400, 12900, 12300, 12000].map((v, i) => ({ bulan: months[i] ?? "", v }));

  return (
    <>
      <section
        className="relative isolate overflow-hidden bg-navy-gradient text-primary-foreground"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(10, 28, 56, 0.88) 0%, rgba(10, 28, 56, 0.62) 55%, rgba(10, 28, 56, 0.35) 100%), url(${caraKerjaHeroImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center 35%",
        }}
      >
        <div className="hero-in container-x py-16 sm:py-20">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky">
            {t("Cara Kerja", "How It Works")}
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold sm:text-5xl">
            {t("Dari freezer Anda ke freezer pelanggan", "From your freezer to your customer's freezer")}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-primary-foreground/85 sm:text-lg">
            {t(
              "Setiap paket dipindai, ditimbang, dan dicatat suhunya di tiap titik serah. Begini jalannya.",
              "Every parcel is scanned, weighed, and temperature-logged at every handoff. Here is how it runs.",
            )}
          </p>
        </div>
      </section>

      <AnchorHeading k="operasi" desc={t("Proses, kapasitas, pemasok, persediaan, dan mutu yang menjaga rantai dingin tetap utuh.", "The processes, capacity, suppliers, inventory and quality that keep the cold chain unbroken.")} />

      <Block title={t("Alur layanan langkah demi langkah", "Service flow, step by step")}>
        <div className="grid gap-8 lg:grid-cols-2">
          <Timeline items={[
            { tag: t("Menit 0", "Minute 0"), title: t("Pesan", "Book"), desc: t("Pesan lewat web atau WhatsApp, pilih suhu beku atau dingin. Nomor resi langsung terbit.", "Book via web or WhatsApp and choose frozen or chilled. A tracking number is issued instantly.") },
            { tag: t("≤ 90 menit", "≤ 90 minutes"), title: t("Jemput", "Pickup"), desc: t("Kurir datang dengan boks pra-dingin, memeriksa suhu produk minimal −15°C, lalu menyegel boks.", "The courier arrives with a pre-chilled box, checks the product is at least −15°C, then seals the box.") },
            { tag: "Hub", title: t("Sortir & simpan", "Sort & store"), desc: t("Paket dipindai dan masuk ruang beku paling lama 10 menit setelah tiba di hub.", "Parcels are scanned and enter the freezer room within 10 minutes of arriving at the hub.") },
          ]} />
          <Timeline items={[
            { tag: t("Rute", "Route"), title: t("Antar", "Deliver"), desc: t("Rute disusun otomatis; sensor di boks mengirim suhu tiap 5 menit.", "Routes are planned automatically; the box sensor reports temperature every 5 minutes.") },
            { tag: t("Serah terima", "Handover"), title: t("Terima & foto", "Receive & photo"), desc: t("Penerima memeriksa segel, kurir memotret bukti dan mencatat suhu akhir.", "The recipient checks the seal; the courier photographs proof and records final temperature.") },
            { tag: t("Selesai", "Done"), title: t("Laporan", "Report"), desc: t("Grafik suhu dan bukti serah tersedia di halaman lacak; tagihan direkap mingguan.", "The temperature chart and proof of delivery appear on the tracking page; invoices are summarised weekly.") },
          ]} />
        </div>
      </Block>

      <Block tone="soft" title={t("Perjalanan paket Anda", "Your parcel's journey")} desc={t("Barang mengalir ke kanan, informasi pesanan dan suhu mengalir dua arah, pembayaran mengalir ke kiri.", "Goods flow right, order and temperature information flows both ways, payment flows left.")}>
        <div className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-center">
          {chain.map((c, i) => (
            <div key={c.h} className="flex flex-1 flex-col items-center gap-2 lg:flex-row">
              <Card className="w-full flex-1 p-4 text-center">
                <c.Icon className="mx-auto size-6 text-navy" />
                <h4 className="mt-2 text-sm font-bold">{c.h}</h4>
                <p className="mt-1 text-xs text-muted-foreground">{c.d}</p>
              </Card>
              {i < chain.length - 1 ? <ChevronRight className="size-5 shrink-0 rotate-90 text-ring lg:rotate-0" /> : null}
            </div>
          ))}
        </div>
        <div className="mt-5 grid gap-3 text-sm sm:grid-cols-3">
          <p className="rounded-xl bg-navy px-4 py-3 text-primary-foreground">→ {t("Aliran barang: produk beku dan dingin", "Goods flow: frozen and chilled products")}</p>
          <p className="rounded-xl bg-sky px-4 py-3 font-medium text-navy-deep">⇄ {t("Aliran informasi: pesanan, resi, data suhu", "Information flow: orders, tracking, temperature data")}</p>
          <p className="rounded-xl bg-cta px-4 py-3 font-medium text-cta-foreground">← {t("Aliran uang: pembayaran & COD", "Money flow: payments & COD")}</p>
        </div>
      </Block>

      <Block sim title={t("Armada, mitra pemasok, dan stok", "Fleet, suppliers and stock")}>
        <div className="grid gap-5 lg:grid-cols-3">
          <Card>
            <Warehouse className="size-6 text-ring" />
            <h4 className="mt-3 font-bold">{t("Kapasitas", "Capacity")}</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>• {t("Ruang beku 24 palet (±14 ton), ruang dingin 6 palet", "Freezer room 24 pallets (±14 tonnes), chiller 6 pallets")}</li>
              <li>• {t("2 van reefer (1 ton) dan 6 motor boks insulasi 80 liter", "2 reefer vans (1 tonne) and 6 motorbikes with 80-litre insulated boxes")}</li>
              <li>• {t("Kapasitas 140 kiriman per hari; terpakai rata-rata 71%", "Capacity of 140 shipments a day; 71% average utilisation")}</li>
            </ul>
          </Card>
          <Card>
            <PackageOpen className="size-6 text-ring" />
            <h4 className="mt-3 font-bold">{t("Pemasok", "Suppliers")}</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>• {t("Ice gel & dry ice: 2 pemasok lokal (cadangan ganda)", "Ice gel & dry ice: 2 local suppliers (dual sourcing)")}</li>
              <li>• {t("Kemasan insulasi: produsen styrofoam dan aluminium foil di Bekasi", "Insulated packaging: styrofoam and foil makers in Bekasi")}</li>
              <li>• {t("Servis mesin pendingin: kontrak perawatan bulanan", "Refrigeration servicing: monthly maintenance contract")}</li>
              <li>• {t("Penilaian pemasok tiap kuartal: mutu, ketepatan, harga", "Quarterly supplier scoring: quality, punctuality, price")}</li>
            </ul>
          </Card>
          <Card>
            <ClipboardCheck className="size-6 text-ring" />
            <h4 className="mt-3 font-bold">{t("Persediaan: FIFO & FEFO", "Inventory: FIFO & FEFO")}</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>• <b className="text-foreground">FEFO</b> {t("(kedaluwarsa terdekat keluar dulu) untuk semua produk pangan titipan.", "(first expired, first out) for all stored food products.")}</li>
              <li>• <b className="text-foreground">FIFO</b> {t("(masuk pertama keluar pertama) untuk kemasan dan ice gel.", "(first in, first out) for packaging and ice gel.")}</li>
              <li>• {t("Stok pengaman ice gel 3 hari; stok opname tiap Senin.", "3-day ice gel safety stock; stock count every Monday.")}</li>
            </ul>
          </Card>
        </div>
      </Block>

      <Block tone="dark" title={t("Pengendalian kualitas", "Quality control")} desc={t("Empat titik kendali kritis yang diperiksa pada setiap kiriman.", "Four critical control points checked on every shipment.")}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { h: t("Suhu terima", "Receiving temperature"), d: t("Produk beku ditolak bila lebih hangat dari −15°C saat dijemput.", "Frozen goods are refused if warmer than −15°C at pickup.") },
            { h: t("Suhu simpan", "Storage temperature"), d: t("Ruang beku −18°C s.d. −22°C, alarm otomatis bila naik ke −15°C.", "Freezer room at −18°C to −22°C, automatic alarm at −15°C.") },
            { h: t("Suhu perjalanan", "Transit temperature"), d: t("Sensor mencatat tiap 5 menit; pembukaan boks dibatasi 60 detik.", "Sensors log every 5 minutes; box openings are limited to 60 seconds.") },
            { h: t("Kebersihan", "Hygiene"), d: t("Boks disanitasi tiap hari; kalibrasi sensor tiap 3 bulan.", "Boxes sanitised daily; sensors calibrated every 3 months.") },
          ].map((c) => (
            <div key={c.h} className="rounded-2xl bg-primary-foreground/10 p-5">
              <Thermometer className="size-5 text-sky" />
              <h4 className="mt-3 font-bold">{c.h}</h4>
              <p className="mt-1 text-sm text-primary-foreground/80">{c.d}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-xs text-primary-foreground/70">
          <span className="font-semibold text-primary-foreground">{t("Sumber", "Source")}:</span>{" "}
          {t("acuan penanganan pangan olahan di sarana peredaran — BPOM, Peraturan BPOM No. 21 Tahun 2021", "reference for handling processed food in distribution facilities — BPOM, BPOM Regulation No. 21 of 2021")}
        </p>
      </Block>

      <Block sim title={t("Kinerja operasional", "Operational performance")} desc={t("Kinerja operasional Juni–November 2026.", "Operational performance June–November 2026.")}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Stat value="2 j 40 m" label={t("rata-rata waktu jemput sampai antar", "average pickup-to-delivery time")} />
          <Stat value="71%" label={t("utilisasi kapasitas armada", "fleet capacity utilisation")} />
          <Stat value="0,8%" label={t("kiriman dengan penyimpangan suhu", "shipments with temperature excursions")} />
          <Stat value="5,2x" label={t("perputaran persediaan per bulan", "inventory turnover per month")} />
        </div>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <Card>
            <div className="flex flex-wrap items-center justify-between gap-2"><h4 className="font-bold">{t("Ketepatan waktu (%)", "On-time delivery (%)")}</h4><SimBadge /></div>
            <div className="mt-4"><SimpleLine data={ontime} x="bulan" lines={[{ key: "v", label: t("Tepat waktu", "On time") }]} domain={[95, 100]} unit="%" /></div>
          </Card>
          <Card>
            <div className="flex flex-wrap items-center justify-between gap-2"><h4 className="font-bold">{t("Biaya per kiriman (Rp)", "Cost per shipment (Rp)")}</h4><SimBadge /></div>
            <div className="mt-4"><SimpleBar data={cost} x="bulan" bars={[{ key: "v", label: t("Biaya", "Cost"), color: "var(--chart-2)" }]} /></div>
          </Card>
        </div>
      </Block>
    </>
  );
}
