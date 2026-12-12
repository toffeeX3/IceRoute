import { createFileRoute } from "@tanstack/react-router";
import { Check, GraduationCap, Lightbulb, Rocket, ShoppingBag, TrendingUp, Utensils } from "lucide-react";

import umkmImg from "@/assets/umkm-frozen.jpg";
import { ContactForm, formField } from "@/components/site/ContactForm";
import { AnchorHeading, Block, btnPrimary, Card, PageHero, Placeholder, SimBadge, Source, Timeline } from "@/components/site/ui";
import { useLang } from "@/lib/i18n";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/program-umkm")({
  head: () => pageHead("Program UMKM", "Program kemitraan IceRoute untuk UMKM makanan beku: paket mitra, pelatihan, dan pendampingan memulai usaha."),
  component: Page,
});

function Page() {
  const { t } = useLang();
  return (
    <>
      <PageHero image={umkmImg} eyebrow={t("Program UMKM", "MSME Program")} title={t("Tumbuh bersama, dari dapur rumah ke seluruh kota", "Grow together, from a home kitchen to the whole city")} desc={t("Program Mitra Beku membantu usaha kecil makanan beku memulai, mengurus izin, dan menjangkau pelanggan lebih jauh.", "The Mitra Beku programme helps small frozen food businesses start up, get licensed and reach customers further away.")}>
        <a href="#daftar-mitra" className={btnPrimary}>{t("Daftar Jadi Mitra", "Become a Partner")}</a>
      </PageHero>

      <AnchorHeading k="umkm" desc={t("Peluang, karakter wirausaha, tahapan memulai usaha, serta peran UMKM dan wirausaha muda dalam ekonomi.", "Opportunities, entrepreneurial traits, the steps to start a business, and the role of MSMEs and young entrepreneurs in the economy.")} />

      <Block title={t("Peluang usaha", "Business opportunities")} desc={t("Rantai dingin yang terjangkau membuka jenis usaha yang sebelumnya sulit dijalankan dari rumah.", "An affordable cold chain unlocks kinds of businesses that were hard to run from home.")}>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { Icon: Utensils, h: t("Produsen frozen food", "Frozen food producer"), d: t("Dimsum, nugget, bakso, pempek, lauk siap masak.", "Dimsum, nuggets, meatballs, pempek, ready-to-cook dishes.") },
            { Icon: ShoppingBag, h: t("Reseller & dropship", "Reseller & dropship"), d: t("Jual tanpa stok di rumah lewat IceRoute Packing.", "Sell without stock at home through IceRoute Packing.") },
            { Icon: TrendingUp, h: t("Pemasok toko & horeka", "Shop & horeca supplier"), d: t("Pasok rutin ke warung, kafe, dan katering.", "Regular supply to stalls, cafés and caterers.") },
            { Icon: Lightbulb, h: t("Titik ambil (agen)", "Pickup point (agent)"), d: t("Sediakan freezer di toko Anda dan terima komisi per paket.", "Host a freezer in your shop and earn commission per parcel.") },
          ].map((c) => (
            <Card key={c.h}><c.Icon className="size-6 text-ring" /><h4 className="mt-3 font-bold">{c.h}</h4><p className="mt-2 text-sm text-muted-foreground">{c.d}</p></Card>
          ))}
        </div>
        <p className="mt-5 text-sm text-muted-foreground">
          {t(
            "Pertumbuhan pasar frozen food Indonesia: diestimasi mencapai US$ 2,78 miliar (Kementerian UMKM, April 2026), dengan permintaan yang meningkat hingga 35% dalam dua tahun terakhir menurut Asosiasi Produsen Makanan Beku Indonesia (APMBI).",
            "Indonesian frozen food market growth: estimated at US$ 2.78 billion (Ministry of MSMEs, April 2026), with demand rising up to 35% over the past two years according to the Indonesian Frozen Food Producers Association (APMBI)."
          )}
        </p>
      </Block>

      <Block tone="soft" sim title={t("Kisah mitra kami", "Our partners' stories")}>
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { n: "Sari Wulandari", b: "Dapur Beku Sari", trait: t("Berani mengambil risiko terukur", "Takes calculated risks"), s: t("Berhenti dari pekerjaan admin, mulai dengan satu freezer bekas. Omzet naik dari Rp8 juta menjadi Rp31 juta per bulan dalam 7 bulan.", "Left an admin job and started with one second-hand freezer. Revenue grew from Rp8 million to Rp31 million a month in 7 months.") },
            { n: "Budi Hartono", b: "Bakso Ikan Pak Budi", trait: t("Tekun dan disiplin mutu", "Persistent and quality-driven"), s: t("Mencatat suhu dan tanggal produksi setiap batch sejak hari pertama; kini memasok 12 warung di Bekasi.", "Has logged temperature and production date for every batch since day one; now supplies 12 stalls in Bekasi.") },
            { n: "Maya Lestari", b: "Maya Frozen Mart", trait: t("Inovatif dan jeli melihat peluang", "Innovative, spots opportunities"), s: t("Membuat paket langganan mingguan untuk ibu bekerja; 64% pelanggannya berlangganan ulang.", "Created weekly subscription bundles for working mothers; 64% of customers renew.") },
          ].map((p) => (
            <Card key={p.n}>
              <SimBadge />
              <p className="mt-3 font-mono text-xs uppercase tracking-wider text-ring">{p.trait}</p>
              <h4 className="mt-1 text-lg font-bold">{p.n}</h4>
              <p className="text-sm text-muted-foreground">{p.b}</p>
              <p className="mt-3 text-sm">{p.s}</p>
            </Card>
          ))}
        </div>
      </Block>

      <Block title={t("Langkah memulai usaha frozen food", "Steps to start a frozen food business")} desc={t("Jalur yang kami dampingi untuk mitra baru, dari ide sampai kiriman pertama.", "The path we guide new partners through, from idea to first shipment.")}>
        <div className="grid gap-8 lg:grid-cols-2">
          <Timeline items={[
            { title: t("Temukan ide & uji pasar", "Find an idea & test the market"), desc: t("Jual 20–30 porsi ke lingkaran terdekat, catat masukan.", "Sell 20–30 portions to people close to you and record feedback.") },
            { title: t("Susun rencana usaha sederhana", "Draft a simple business plan"), desc: t("Hitung modal, harga pokok, harga jual, dan titik impas.", "Work out capital, cost of goods, selling price and break-even.") },
            { title: t("Pilih bentuk usaha & urus NIB", "Choose an entity & get an NIB"), desc: t("Usaha perseorangan cukup untuk memulai; NIB diurus daring lewat OSS.", "A sole proprietorship is enough to start; the NIB is obtained online via OSS.") },
          ]} />
          <Timeline items={[
            { title: t("Urus izin pangan", "Get food permits"), desc: t("Sertifikat halal, serta izin edar sesuai jenis dan risiko produk.", "Halal certification and a distribution permit that fits the product type and risk.") },
            { title: t("Siapkan produksi & kemasan", "Set up production & packaging"), desc: t("Label, tanggal kedaluwarsa, kemasan vakum, dan pembekuan yang benar.", "Labels, expiry dates, vacuum packaging and proper freezing.") },
            { title: t("Luncurkan & kirim", "Launch & ship"), desc: t("Buka toko online, sambungkan ke IceRoute, evaluasi tiap bulan.", "Open an online store, connect to IceRoute, review every month.") },
          ]} />
        </div>
        <Source>{t("ketentuan perizinan berusaha berbasis risiko — Pemerintah RI, PP No. 5 Tahun 2021; kriteria UMKM — PP No. 7 Tahun 2021", "risk-based business licensing rules — Government of Indonesia, Government Regulation No. 5 of 2021; MSME criteria — Government Regulation No. 7 of 2021")}</Source>
      </Block>

      <Block tone="dark" title={t("Mengapa UMKM penting", "Why MSMEs matter")}>
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl bg-primary-foreground/10 p-6">
            <h4 className="font-bold text-sky">{t("Peran", "Role")}</h4>
            <dl className="mt-4 grid gap-4 sm:grid-cols-3">
              <div><dd className="text-3xl font-extrabold">65,5 {t("jt", "M")}</dd><dt className="text-sm text-primary-foreground/75">{t("unit usaha", "business units")}</dt></div>
              <div><dd className="text-3xl font-extrabold">61,9%</dd><dt className="text-sm text-primary-foreground/75">{t("kontribusi terhadap PDB", "contribution to GDP")}</dt></div>
              <div><dd className="text-3xl font-extrabold">119 {t("jt", "M")}</dd><dt className="text-sm text-primary-foreground/75">{t("tenaga kerja (±97%)", "workers (±97%)")}</dt></div>
            </dl>
            <Source className="text-primary-foreground/70 [&>span]:text-primary-foreground">{t("Kementerian UMKM (mengutip data BPS), Juli 2025", "Ministry of MSMEs (citing BPS data), July 2025")}</Source>
            <p className="mt-4 text-sm text-primary-foreground/80">{t("Sebagai pembanding, pada 2021 tercatat 64,2 juta UMKM dengan kontribusi 61,07% terhadap PDB atau Rp8.573,89 triliun.", "For comparison, 2021 recorded 64.2 million MSMEs contributing 61.07% of GDP, or Rp8,573.89 trillion.")}</p>
            <Source className="text-primary-foreground/70 [&>span]:text-primary-foreground">{t("Kemenkop UKM, 2021", "Ministry of Cooperatives and SMEs, 2021")}</Source>
          </div>
          <div className="rounded-2xl bg-primary-foreground/10 p-6">
            <h4 className="font-bold text-sky">{t("Tantangan", "Challenges")}</h4>
            <ul className="mt-4 space-y-3 text-sm text-primary-foreground/85">
              <li>• {t("Produktivitas yang masih rendah", "Productivity that remains low")}</li>
              <li>• {t("Keterbatasan akses pembiayaan", "Limited access to financing")}</li>
              <li>• {t("Digitalisasi yang belum merata", "Uneven digitalisation")}</li>
              <li>• {t("Lemahnya jejaring pasar", "Weak market networks")}</li>
            </ul>
            <p className="mt-4 text-sm text-primary-foreground/80">{t("Pemerintah menargetkan penyaluran KUR Rp300 triliun kepada 2,34 juta debitur pada 2025.", "The government targeted Rp300 trillion in KUR lending to 2.34 million borrowers in 2025.")}</p>
            <Source className="text-primary-foreground/70 [&>span]:text-primary-foreground">{t("Kementerian UMKM, Juli 2025", "Ministry of MSMEs, July 2025")}</Source>
            <p className="mt-4 text-sm text-primary-foreground/80">{t("Khusus pangan beku, tantangan tambahan adalah biaya listrik dan akses cold storage — celah yang diisi IceRoute.", "For frozen food specifically, electricity costs and cold storage access add to the challenge — the gap IceRoute fills.")}</p>
          </div>
        </div>
      </Block>

      <Block title={t("Wirausaha muda bersama IceRoute", "Young entrepreneurs with IceRoute")}>
        <div className="grid gap-5 lg:grid-cols-3">
          <Card>
            <GraduationCap className="size-6 text-ring" />
            <h4 className="mt-3 font-bold">{t("Dari pencari kerja menjadi pencipta kerja", "From job seekers to job creators")}</h4>
            <p className="mt-2 text-sm text-muted-foreground">{t("Lulusan perguruan tinggi membawa literasi digital, pembukuan, dan pemasaran daring yang mempercepat UMKM naik kelas.", "University graduates bring digital literacy, bookkeeping and online marketing that help MSMEs scale up faster.")}</p>
            <p className="mt-3 text-sm">
              {t(
                "Rasio kewirausahaan nasional: 3,30% pada tahun 2026, naik dari 3,29% pada 2025 (Kementerian UMKM, November 2026).",
                "National entrepreneurship ratio: 3.30% in 2026, up from 3.29% in 2025 (Ministry of MSMEs, November 2026)."
              )}
            </p>
          </Card>
          <Card>
            <Rocket className="size-6 text-ring" />
            <h4 className="mt-3 font-bold">{t("Inisiatif wirausaha muda sejak awal", "Young entrepreneur initiative from day one")}</h4>
            <p className="mt-2 text-sm text-muted-foreground">{t("Dirintis oleh tim muda yang menggabungkan riset pasar, pencatatan keuangan, dan teknologi sederhana untuk membantu UMKM mengirim produk beku secara lebih tertib.", "Started by a young team combining market research, financial recording and lightweight tech to help MSMEs ship frozen goods more reliably.")}</p>
            <SimBadge className="mt-3" />
          </Card>
          <Card>
            <Lightbulb className="size-6 text-ring" />
            <h4 className="mt-3 font-bold">{t("Program Magang Wirausaha Beku", "Frozen Entrepreneur Internship")}</h4>
            <p className="mt-2 text-sm text-muted-foreground">{t("Setiap semester, 6 mahasiswa mendampingi mitra UMKM menyusun pembukuan dan toko online. 2 peserta angkatan pertama kini membuka usaha sendiri.", "Each semester, 6 students help MSME partners with bookkeeping and online stores. 2 from the first cohort now run their own businesses.")}</p>
            <SimBadge className="mt-3" />
          </Card>
        </div>
      </Block>

      <Block tone="soft" sim title={t("Paket kemitraan", "Partnership packages")}>
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { n: t("Mitra Rintis", "Starter"), p: t("Gratis", "Free"), f: [t("Tarif Express normal", "Standard Express rates"), t("1 kelas pelatihan per bulan", "1 training class a month"), t("Grup komunitas mitra", "Partner community group")] },
            { n: t("Mitra Tumbuh", "Growth"), p: "Rp149.000" + t(" / bulan", " / month"), f: [t("Diskon 8% semua kiriman", "8% off all shipments"), t("1 rak beku termasuk", "1 frozen shelf included"), t("Pendampingan izin edar", "Permit application support"), t("Tempo bayar 14 hari", "14-day payment terms")], hot: true },
            { n: t("Mitra Mapan", "Established"), p: "Rp499.000" + t(" / bulan", " / month"), f: [t("Diskon 12% semua kiriman", "12% off all shipments"), t("1 palet beku termasuk", "1 frozen pallet included"), t("Packing prioritas", "Priority packing"), t("Manajer akun khusus", "Dedicated account manager")] },
          ].map((k) => (
            <Card key={k.n} className={k.hot ? "border-2 border-navy" : undefined}>
              <div className="flex items-center justify-between gap-2"><h4 className="text-lg font-bold">{k.n}</h4><SimBadge /></div>
              <p className="mt-2 text-2xl font-extrabold text-navy">{k.p}</p>
              <ul className="mt-4 space-y-2 text-sm">{k.f.map((f) => (<li key={f} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-success" />{f}</li>))}</ul>
            </Card>
          ))}
        </div>
      </Block>

      <Block sim title={t("Pelatihan", "Training")} desc={t("Kelas gratis untuk mitra, daring dan di hub Cakung.", "Free classes for partners, online and at the Cakung hub.")}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [t("Sabtu, 12 Des 2026", "Sat, 12 Dec 2026"), t("Kemasan & label pangan beku", "Frozen food packaging & labelling")],
            [t("Sabtu, 19 Des 2026", "Sat, 19 Dec 2026"), t("Menghitung harga pokok dan harga jual", "Calculating cost of goods and selling price")],
            [t("Sabtu, 9 Jan 2027", "Sat, 9 Jan 2027"), t("Mengurus NIB dan izin edar", "Getting your NIB and distribution permit")],
            [t("Sabtu, 16 Jan 2027", "Sat, 16 Jan 2027"), t("Foto produk & jualan di marketplace", "Product photos & selling on marketplaces")],
          ].map((c) => (<Card key={c[1]} className="p-5"><p className="font-mono text-xs text-ring">{c[0]}</p><h4 className="mt-2 font-bold">{c[1]}</h4></Card>))}
        </div>
      </Block>

      <Block id="daftar-mitra" tone="soft" title={t("Daftar jadi mitra", "Become a partner")} desc={t("Kami akan menghubungi Anda untuk menjadwalkan kunjungan dan kiriman percobaan.", "We will contact you to schedule a visit and a trial shipment.")}>
        <Card className="max-w-3xl">
          <ContactForm
            subject="Pendaftaran Mitra UMKM"
            submitLabel={t("Daftar Sekarang", "Register Now")}
            extra={
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5 text-sm font-medium">{t("Jenis produk", "Product type")}<input name="produk" maxLength={100} className={formField} placeholder={t("mis. dimsum, nugget", "e.g. dimsum, nuggets")} /></label>
                <label className="grid gap-1.5 text-sm font-medium">{t("Paket yang diminati", "Package of interest")}
                  <select name="paket" className={formField} defaultValue="Mitra Tumbuh"><option>Mitra Rintis</option><option>Mitra Tumbuh</option><option>Mitra Mapan</option></select>
                </label>
              </div>
            }
          />
        </Card>
      </Block>
    </>
  );
}
