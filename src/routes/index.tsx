import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Building2, Coins, HandCoins, Leaf, MapPinned, ShieldCheck, Target, Thermometer, Users, Wallet } from "lucide-react";

import heroImg from "@/assets/hero-reefer.jpg";
import courierImg from "@/assets/courier-handover.jpg";
import { useServices } from "@/components/site/services";
import { AnchorHeading, Block, btnGhost, btnPrimary, Card, SimBadge, Source, Stat, Testimonial, Timeline } from "@/components/site/ui";
import { useLang } from "@/lib/i18n";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Logistik Cold Chain untuk UMKM Jakarta",
      "IceRoute mengantar dan menyimpan makanan beku dan segar UMKM Jabodetabek dengan suhu terjaga dan tarif terjangkau.",
    ),
  component: Index,
});

function Index() {
  const { t } = useLang();
  const services = useServices();

  return (
    <>
      <section className="relative isolate overflow-hidden text-primary-foreground">
        <img src={heroImg} alt="" fetchPriority="high" width={1792} height={1008} className="hero-zoom absolute inset-0 -z-20 size-full object-cover" />
        <div className="bg-hero-overlay absolute inset-0 -z-10" />
        <div className="hero-in container-x py-20 sm:py-28 lg:py-36">
          <p className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-3 py-1 font-mono text-xs uppercase tracking-[0.18em] text-sky backdrop-blur-sm">
            <Thermometer className="size-3.5" /> {t("Cold chain untuk UMKM · Jakarta", "Cold chain for MSMEs · Jakarta")}
          </p>
          <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.05] sm:text-6xl">
            {t("Dingin terjaga, usaha melaju.", "Cold kept. Business moving.")}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-primary-foreground/85">
            {t(
              "Kirim dan simpan makanan beku serta segar dengan suhu yang terpantau dari dapur Anda sampai ke tangan pelanggan — dengan tarif yang masuk akal untuk usaha kecil.",
              "Ship and store frozen and fresh food with temperature tracked from your kitchen to your customer's hands — at rates that make sense for a small business.",
            )}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/layanan-tarif" className={btnPrimary + " group"}>
              {t("Cek Tarif", "Check Rates")} <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link to="/lacak-pengiriman" className={btnGhost}>
              {t("Lacak Pengiriman", "Track Shipment")}
            </Link>
          </div>
        </div>
      </section>

      <Block
        eyebrow={t("Layanan", "Services")}
        title={t("Empat layanan, satu rantai dingin", "Four services, one cold chain")}
        desc={t("Ambil satu layanan atau gabungkan semuanya sesuai tahap usaha Anda.", "Take one service or combine them all as your business grows.")}
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <Card key={s.name} className="flex flex-col">
              <span className="flex size-11 items-center justify-center rounded-xl bg-sky-soft text-navy"><s.Icon className="size-5" /></span>
              <h4 className="mt-4 text-lg font-bold">{s.name}</h4>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{s.short}</p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <p className="price-pop text-sm font-bold text-navy">{s.price}</p>
                <SimBadge />
              </div>
            </Card>
          ))}
        </div>
        <Link to="/layanan-tarif" className="mt-6 inline-flex items-center gap-1.5 group text-sm font-bold text-navy hover:underline">
          {t("Lihat katalog dan tabel tarif", "See the catalogue and rate table")} <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </Block>

      <AnchorHeading
        k="profil"
        desc={t(
          "Siapa kami, bisnis apa yang kami jalankan, dan apa artinya bagi ekonomi Jakarta dan sekitarnya.",
          "Who we are, what business we run, and what it means for the economy of Jakarta and its surroundings.",
        )}
      />

      <Block
        eyebrow={t("Profil", "Profile")}
        title={t("Sekilas tentang kami", "At a glance")}
        desc={t(
          "IceRoute adalah usaha jasa berorientasi laba dengan misi sosial: membuat rantai dingin bisa dijangkau usaha kecil.",
          "IceRoute is a for-profit service business with a social mission: making the cold chain reachable for small businesses.",
        )}
      >
        <div className="grid gap-5 lg:grid-cols-4">
          <Card className="bg-navy text-primary-foreground lg:col-span-1">
            <Target className="size-6 text-sky" />
            <h4 className="mt-3 font-bold">{t("Tujuan", "Purpose")}</h4>
            <ul className="mt-3 space-y-2 text-sm text-primary-foreground/85">
              <li>• {t("Laba berkelanjutan bagi pemegang saham", "Sustainable profit for shareholders")}</li>
              <li>• {t("Menekan susut produk beku UMKM", "Cutting frozen product loss for MSMEs")}</li>
              <li>• {t("Membuka lapangan kerja logistik lokal", "Creating local logistics jobs")}</li>
            </ul>
          </Card>
          {[
            { Icon: Building2, h: t("Sektor", "Sector"), v: t("Tersier (jasa)", "Tertiary (services)"), d: t("Transportasi dan pergudangan berpendingin. KBLI 52102, 49431, 53201.", "Refrigerated transport and warehousing. KBLI 52102, 49431, 53201.") },
            { Icon: Users, h: t("Skala", "Scale"), v: t("Usaha kecil (startup)", "Small enterprise (startup)"), d: t("14 karyawan dan 5 pendiri; modal disetor Rp1,2 miliar.", "14 employees and 5 founders; Rp1.2 billion paid-up capital."), sim: true },
            { Icon: MapPinned, h: t("Pasar", "Market"), v: t("B2B lokal–regional", "Local–regional B2B"), d: t("UMKM frozen food, katering, dan toko daging/ikan di Jabodetabek; antarkota ke Bandung & Semarang.", "Frozen food MSMEs, caterers and meat/fish shops in Greater Jakarta; intercity to Bandung & Semarang.") },
          ].map((c) => (
            <Card key={c.h}>
              <c.Icon className="size-6 text-ring" />
              <p className="mt-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">{c.h}</p>
              <h4 className="mt-1 text-lg font-bold">{c.v}</h4>
              <p className="mt-2 text-sm text-muted-foreground">{c.d}</p>
              {c.sim ? <SimBadge className="mt-3" /> : null}
            </Card>
          ))}
        </div>
      </Block>

      <Block tone="soft" sim eyebrow={t("Pilot Maret–November 2026", "Pilot March–November 2026")} title={t("Pencapaian kami sejauh ini", "Our progress so far")}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Stat value="1.842" label={t("kiriman selesai selama pilot", "shipments completed during pilot")} />
          <Stat value="38" label={t("mitra UMKM aktif", "active MSME partners")} />
          <Stat value="98,6%" label={t("tiba tepat waktu", "delivered on time")} />
          <Stat value="99,2%" label={t("kiriman dengan suhu dalam batas", "shipments kept within temperature limits")} />
        </div>
      </Block>

      <Block eyebrow={t("Keunggulan", "Advantages")} title={t("Kenapa memilih IceRoute", "Why choose IceRoute")}>
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <img src={courierImg} alt={t("Kurir menyerahkan boks pendingin ke pemilik toko", "Courier handing a cooler box to a shop owner")} loading="lazy" width={1472} height={1104} className="aspect-4/3 w-full rounded-3xl object-cover shadow-soft" />
          <div className="grid gap-4">
            {[
              { Icon: Wallet, h: t("Bayar sesuai pakai", "Pay as you use"), d: t("Tanpa minimum bulanan. Mulai dari satu paket atau satu rak.", "No monthly minimum. Start with one parcel or one shelf.") },
              { Icon: Thermometer, h: t("Suhu transparan", "Transparent temperature"), d: t("Grafik suhu tiap kiriman bisa dibuka pelanggan dari nomor resi.", "Every shipment's temperature chart opens from its tracking number.") },
              { Icon: ShieldCheck, h: t("Garansi rantai dingin", "Cold chain guarantee"), d: t("Jika suhu keluar batas karena kami, ongkir dan nilai barang diganti sesuai ketentuan.", "If temperature leaves the limits because of us, shipping and goods value are refunded per our terms.") },
              { Icon: HandCoins, h: t("Pendampingan UMKM", "MSME support"), d: t("Pelatihan kemasan, label, dan izin edar untuk mitra.", "Packaging, labelling and permit training for partners.") },
            ].map((v) => (
              <div key={v.h} className="flex gap-4 rounded-2xl border border-border p-5">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-navy text-sky"><v.Icon className="size-5" /></span>
                <div><h4 className="font-bold">{v.h}</h4><p className="mt-1 text-sm text-muted-foreground">{v.d}</p></div>
              </div>
            ))}
          </div>
        </div>
      </Block>

      <Block
        tone="dark"
        eyebrow={t("Dampak", "Impact")}
        title={t("Dampak bagi usaha lokal", "Our impact on local business")}
        desc={t(
          "Usaha kecil adalah tulang punggung ekonomi. Rantai dingin yang terjangkau membantu mereka menjual lebih jauh dan membuang lebih sedikit.",
          "Small businesses are the backbone of the economy. An affordable cold chain helps them sell further and waste less.",
        )}
      >
        <div className="grid gap-5 lg:grid-cols-3">
          <div className="rounded-2xl bg-primary-foreground/10 p-6 lg:col-span-1">
            <p className="font-mono text-xs uppercase tracking-wider text-sky">{t("Konteks nasional", "National context")}</p>
            <dl className="mt-4 space-y-4">
              <div><dd className="text-3xl font-extrabold">65,5 {t("juta", "million")}</dd><dt className="text-sm text-primary-foreground/75">{t("unit UMKM di Indonesia", "MSME units in Indonesia")}</dt></div>
              <div><dd className="text-3xl font-extrabold">61,9%</dd><dt className="text-sm text-primary-foreground/75">{t("kontribusi UMKM terhadap PDB", "MSME contribution to GDP")}</dt></div>
              <div><dd className="text-3xl font-extrabold">±97%</dd><dt className="text-sm text-primary-foreground/75">{t("tenaga kerja nasional diserap UMKM (119 juta orang)", "of the national workforce employed by MSMEs (119 million people)")}</dt></div>
            </dl>
            <Source className="text-primary-foreground/70 [&>span]:text-primary-foreground">
              {t("Kementerian UMKM (mengutip data BPS), Juli 2025", "Ministry of MSMEs (citing BPS data), July 2025")}
            </Source>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            {[
              { Icon: Users, h: t("Penyerapan tenaga kerja", "Job creation"), d: t("14 karyawan tetap dan 22 kurir mitra, 80% berdomisili di Jakarta Timur dan Bekasi.", "14 permanent staff and 22 partner couriers, 80% living in East Jakarta and Bekasi."), sim: true },
              { Icon: Coins, h: t("Pendapatan UMKM naik", "Higher MSME income"), d: t("Mitra pilot melaporkan rata-rata jangkauan pasar naik dari radius 5 km menjadi 25 km.", "Pilot partners report average market reach growing from a 5 km to a 25 km radius."), sim: true },
              { Icon: Leaf, h: t("Susut pangan turun", "Less food loss"), d: t("Tingkat produk rusak di perjalanan turun dari 6,5% menjadi 0,8% pada mitra pilot.", "In-transit spoilage fell from 6.5% to 0.8% among pilot partners."), sim: true },
              { Icon: Building2, h: t("Pajak & rantai pemasok lokal", "Taxes & local suppliers"), d: t("Membayar pajak daerah dan pusat, serta membeli kemasan, ice gel, dan servis armada dari pemasok lokal.", "Paying local and national taxes, and buying packaging, ice gel and fleet servicing from local suppliers.") },
            ].map((c) => (
              <div key={c.h} className="rounded-2xl bg-primary-foreground/10 p-5">
                <c.Icon className="size-5 text-sky" />
                <h4 className="mt-3 font-bold">{c.h}</h4>
                <p className="mt-1 text-sm text-primary-foreground/80">{c.d}</p>
                {c.sim ? <SimBadge className="mt-3 text-primary-foreground" /> : null}
              </div>
            ))}
          </div>
        </div>
      </Block>

      <Block eyebrow="Roadmap" title={t("Peta jalan 2026–2029", "Roadmap 2026–2029")} sim>
        <div className="grid gap-8 lg:grid-cols-2">
          <Timeline
            items={[
              { tag: "Q1 2026", title: t("Pendirian & legalitas", "Founding & legal setup"), desc: t("Akta PT, NIB, sewa hub Cakung berkapasitas 24 palet.", "PT deed, NIB, leasing the 24-pallet Cakung hub.") },
              { tag: "Q2–Q3 2026", title: t("Pilot Jakarta Timur", "East Jakarta pilot"), desc: t("38 mitra UMKM, 2 van reefer, 6 motor berboks insulasi.", "38 MSME partners, 2 reefer vans, 6 insulated-box motorbikes.") },
              { tag: "Q4 2026", title: t("Perluasan Jabodetabek", "Greater Jakarta expansion"), desc: t("Layanan sameday ke Bekasi, Depok, Tangerang; peluncuran pelacakan suhu publik.", "Same-day service to Bekasi, Depok, Tangerang; public temperature tracking launch.") },
            ]}
          />
          <Timeline
            items={[
              { tag: "2027", title: t("Hub kedua & aplikasi mitra", "Second hub & partner app"), desc: t("Hub Tangerang, aplikasi pemesanan, target 250 mitra.", "Tangerang hub, booking app, target of 250 partners.") },
              { tag: "2028", title: t("Koridor Jawa", "Java corridor"), desc: t("Rute reguler Jakarta–Bandung–Semarang–Surabaya.", "Regular Jakarta–Bandung–Semarang–Surabaya routes.") },
              { tag: "2029", title: t("Cold storage tenaga surya", "Solar-powered cold storage"), desc: t("30% listrik hub dari panel surya atap dan armada motor listrik.", "30% of hub electricity from rooftop solar and an electric motorbike fleet.") },
            ]}
          />
        </div>
      </Block>

      <Block tone="soft" eyebrow={t("Testimoni", "Testimonials")} title={t("Apa kata mitra kami", "What our partners say")} sim>
        <div className="grid gap-5 md:grid-cols-3">
          <Testimonial quote={t("Dulu dimsum saya cuma berani kirim sekitar Cakung. Sekarang pesanan dari Depok dan Tangerang sampai masih beku keras.", "I used to ship my dimsum only around Cakung. Now orders to Depok and Tangerang arrive rock-solid frozen.")} name="Sari Wulandari" role={t("Pemilik Dapur Beku Sari, Jakarta Timur", "Owner, Dapur Beku Sari, East Jakarta")} />
          <Testimonial quote={t("Sewa satu rak saja sudah cukup buat stok seminggu. Freezer rumah akhirnya bisa dipakai keluarga lagi.", "Renting a single shelf covers a week of stock. Our home freezer finally belongs to the family again.")} name="Budi Hartono" role={t("Produsen bakso ikan, Bekasi", "Fish ball producer, Bekasi")} />
          <Testimonial quote={t("Pelanggan suka bisa lihat grafik suhunya. Komplain barang lembek turun drastis sejak pakai IceRoute.", "Customers love seeing the temperature chart. Complaints about thawed goods dropped sharply since we switched.")} name="Maya Lestari" role={t("Reseller frozen food, Depok", "Frozen food reseller, Depok")} />
        </div>
      </Block>
    </>
  );
}
