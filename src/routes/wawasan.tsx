import { createFileRoute } from "@tanstack/react-router";

import courierImg from "@/assets/courier-handover.jpg";
import storageImg from "@/assets/cold-storage.jpg";
import umkmImg from "@/assets/umkm-frozen.jpg";
import { SimpleBar, SimpleLine } from "@/components/site/Charts";
import { AnchorHeading, Block, Card, PageHero, Placeholder, SimBadge, Source } from "@/components/site/ui";
import { useLang } from "@/lib/i18n";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/wawasan")({
  head: () => pageHead("Wawasan", "Laporan analisis makro, studi kasus sewa vs beli cold storage, dan artikel seputar rantai dingin dari IceRoute."),
  component: Page,
});

function Page() {
  const { t } = useLang();

  const inflasi = [
    { p: "Nov 2025", v: 2.72 },
    { p: "Sep 2026", v: 3.28 },
    { p: t("Okt 2026", "Oct 2026"), v: 3.23 },
    { p: "Nov 2026", v: 3.01 },
  ];
  const birate = [
    { p: "Apr 2026", v: 4.75 },
    { p: "Jun 2026", v: 5.75 },
    { p: t("Okt 2026", "Oct 2026"), v: 5.75 },
    { p: "Nov 2026", v: 6.0 },
  ];
  const kurs = [
    ["18/11", 18252], ["19/11", 18269], ["20/11", 18278], ["23/11", 18223], ["24/11", 18204], ["25/11", 18303], ["26/11", 18390], ["27/11", 18375], ["30/11", 18392],
  ].map(([p, v]) => ({ p: String(p), v: Number(v) }));
  const pdb = [
    { p: "TW III 2025", v: 5.04 },
    { p: "TW II 2026", v: 5.29 },
    { p: "TW III 2026", v: 5.47 },
  ];
  const sewaBeli = [0, 6, 12, 18, 24, 30, 36, 42, 48, 54, 60].map((m) => ({ bulan: m, sewa: +(14.5 * m).toFixed(1), beli: +(285 + 6.6 * m).toFixed(1) }));

  const posts = [
    {
      img: umkmImg,
      date: t("24 November 2026", "24 November 2026"),
      title: t("5 kesalahan mengemas frozen food yang bikin pelanggan komplain", "5 frozen food packing mistakes that trigger complaints"),
      excerpt: t("Dari ice gel yang kurang sampai kemasan tidak vakum — dan cara memperbaikinya dengan biaya di bawah Rp2.000 per paket.", "From too little ice gel to non-vacuum packs — and how to fix them for under Rp2,000 a parcel."),
      body: t("Kesalahan paling sering adalah mengirim produk yang belum beku sempurna. Bekukan minimal 12 jam sebelum dikirim. Kedua, gunakan kemasan vakum agar tidak terbentuk bunga es. Ketiga, sesuaikan jumlah ice gel dengan lama perjalanan. Keempat, beri label tanggal produksi dan kedaluwarsa. Kelima, jangan membuka-tutup boks saat menunggu kurir.", "The most common mistake is shipping products that are not fully frozen. Freeze for at least 12 hours before shipping. Second, use vacuum packs to prevent frost. Third, match ice gel quantity to transit time. Fourth, label production and expiry dates. Fifth, do not keep opening the box while waiting for the courier."),
    },
    {
      img: storageImg,
      date: t("10 November 2026", "10 November 2026"),
      title: t("FIFO atau FEFO? Cara mengatur stok beku agar tidak ada yang terbuang", "FIFO or FEFO? Managing frozen stock so nothing goes to waste"),
      excerpt: t("Dua metode rotasi stok, kapan memakainya, dan contoh lembar catatan sederhana.", "Two stock rotation methods, when to use each, and a simple log sheet example."),
      body: t("FIFO mengeluarkan barang yang masuk lebih dulu, cocok untuk kemasan dan bahan dengan umur simpan panjang. FEFO mengeluarkan barang dengan tanggal kedaluwarsa terdekat, wajib untuk pangan. Tandai setiap batch dengan stiker warna per minggu, dan letakkan stok lama di depan.", "FIFO releases goods that arrived first and suits packaging and long-life materials. FEFO releases goods closest to expiry and is essential for food. Mark each batch with a weekly colour sticker and keep older stock at the front."),
    },
    {
      img: courierImg,
      date: t("28 Oktober 2026", "28 October 2026"),
      title: t("Suku bunga naik, rupiah melemah: apa artinya untuk usaha frozen food?", "Rates up, rupiah down: what does it mean for frozen food businesses?"),
      excerpt: t("Membaca kabar ekonomi dari sudut pandang penjual makanan beku rumahan.", "Reading the economic news from a home-based frozen food seller's point of view."),
      body: t("Suku bunga yang lebih tinggi membuat cicilan freezer dan modal kerja lebih mahal, jadi pertimbangkan sewa rak daripada membeli. Rupiah yang melemah menaikkan harga bahan impor seperti kedelai dan daging sapi; kunci harga dengan pemasok bila bisa. Tetap pantau harga pokok tiap bulan.", "Higher interest rates make freezer instalments and working capital more expensive, so consider renting a shelf instead of buying. A weaker rupiah raises imported input prices such as soybeans and beef; lock in supplier prices where you can. Keep reviewing your cost of goods monthly."),
    },
  ];

  return (
    <>
      <PageHero eyebrow={t("Wawasan", "Insights")} title={t("Membaca ekonomi dari balik pintu cold storage", "Reading the economy from behind the cold storage door")} desc={t("Laporan, studi kasus, dan tips praktis dari tim IceRoute untuk pelaku usaha pangan beku.", "Reports, case studies and practical tips from the IceRoute team for frozen food businesses.")} />

      <AnchorHeading k="makro" desc={t("Edisi Desember 2026: kondisi ekonomi nasional dan cara kami menyikapinya.", "December 2026 edition: national economic conditions and our strategic response.")} />

      <Block title={t("Indikator utama", "Key indicators")} desc={t("Angka resmi terbaru yang kami pantau setiap bulan.", "The latest official figures we monitor every month.")}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { v: "3,01%", l: t("Inflasi IHK tahunan (yoy)", "Annual CPI inflation (yoy)"), s: t("BPS, November 2026", "BPS, November 2026") },
            { v: "6,00%", l: "BI-Rate", s: t("Bank Indonesia, RDG 17–18 November 2026", "Bank Indonesia, Board meeting 17–18 November 2026") },
            { v: "Rp18.392", l: t("Kurs JISDOR per dolar AS", "JISDOR rate per US dollar"), s: t("Bank Indonesia, 30 November 2026", "Bank Indonesia, 30 November 2026") },
            { v: "5,47%", l: t("Pertumbuhan PDB (yoy)", "GDP growth (yoy)"), s: t("BPS, Triwulan III 2026", "BPS, Q3 2026") },
          ].map((c) => (
            <Card key={c.l} className="p-5"><p className="text-3xl font-extrabold text-navy">{c.v}</p><p className="mt-1 text-sm text-muted-foreground">{c.l}</p><Source>{c.s}</Source></Card>
          ))}
        </div>
      </Block>

      <Block tone="soft" title={t("Tren ekonomi terkini", "Latest economic trends")}>
        <div className="grid gap-5 lg:grid-cols-2">
          <Card>
            <h4 className="font-bold">{t("Inflasi IHK (% yoy)", "CPI inflation (% yoy)")}</h4>
            <div className="mt-4"><SimpleBar data={inflasi} x="p" bars={[{ key: "v", label: t("Inflasi", "Inflation") }]} unit="%" /></div>
            <p className="mt-3 text-sm text-muted-foreground">{t("Inflasi melandai dan tetap dalam sasaran 2,5±1%. Secara bulanan terjadi deflasi 0,04%; komponen pangan bergejolak masih 5,23% (yoy).", "Inflation eased and stays within the 2.5±1% target. Month on month there was 0.04% deflation; volatile food is still at 5.23% (yoy).")}</p>
            <Source>{t("BPS dan Bank Indonesia, November 2025–November 2026", "BPS and Bank Indonesia, November 2025–November 2026")}</Source>
          </Card>
          <Card>
            <h4 className="font-bold">BI-Rate (%)</h4>
            <div className="mt-4"><SimpleLine data={birate} x="p" lines={[{ key: "v", label: "BI-Rate" }]} domain={[4, 6.5]} unit="%" step /></div>
            <p className="mt-3 text-sm text-muted-foreground">{t("BI-Rate naik dari 4,75% menjadi 5,75% pada Mei–Juni, lalu 6,00% pada November 2026 untuk menjaga stabilitas rupiah.", "The BI-Rate rose from 4.75% to 5.75% in May–June, then to 6.00% in November 2026 to stabilise the rupiah.")}</p>
            <Source>{t("Bank Indonesia, April–November 2026", "Bank Indonesia, April–November 2026")}</Source>
          </Card>
          <Card>
            <h4 className="font-bold">{t("Kurs JISDOR (Rp per dolar AS)", "JISDOR rate (Rp per US dollar)")}</h4>
            <div className="mt-4"><SimpleLine data={kurs} x="p" lines={[{ key: "v", label: "JISDOR", color: "var(--chart-2)" }]} domain={[18150, 18450]} /></div>
            <p className="mt-3 text-sm text-muted-foreground">{t("Rupiah melemah sepanjang November 2026 dan ditutup di Rp18.392 per dolar AS.", "The rupiah weakened through November 2026, closing at Rp18,392 per US dollar.")}</p>
            <Source>{t("Bank Indonesia, 18–30 November 2026", "Bank Indonesia, 18–30 November 2026")}</Source>
          </Card>
          <Card>
            <h4 className="font-bold">{t("Pertumbuhan PDB (% yoy)", "GDP growth (% yoy)")}</h4>
            <div className="mt-4"><SimpleBar data={pdb} x="p" bars={[{ key: "v", label: t("Pertumbuhan", "Growth"), color: "var(--chart-4)" }]} unit="%" /></div>
            <p className="mt-3 text-sm text-muted-foreground">{t("Ekonomi tumbuh 5,47%; lapangan usaha akomodasi dan makan minum tumbuh tertinggi, 11,22%.", "The economy grew 5.47%; accommodation and food services grew fastest at 11.22%.")}</p>
            <Source>{t("BPS, Triwulan III 2025–Triwulan III 2026", "BPS, Q3 2025–Q3 2026")}</Source>
          </Card>
        </div>
      </Block>

      <Block title={t("Kebijakan pemerintah dan Bank Indonesia", "Government and Bank Indonesia policy")}>
        <div className="grid gap-5 md:grid-cols-2">
          <Card>
            <h4 className="text-lg font-bold text-navy">{t("Moneter", "Monetary")}</h4>
            <p className="mt-2 text-sm text-muted-foreground">{t("Bank Indonesia menaikkan BI-Rate 25 bps menjadi 6,00%, suku bunga Deposit Facility 5,25% dan Lending Facility 6,75%, sebagai langkah stabilisasi rupiah dan menjaga inflasi dalam sasaran. Bagi kami: bunga pinjaman armada berpotensi naik.", "Bank Indonesia raised the BI-Rate by 25 bps to 6.00%, with the Deposit Facility at 5.25% and Lending Facility at 6.75%, to stabilise the rupiah and keep inflation on target. For us: fleet loan interest may rise.")}</p>
            <Source>{t("Bank Indonesia, November 2026", "Bank Indonesia, November 2026")}</Source>
          </Card>
          <Card>
            <h4 className="text-lg font-bold text-navy">{t("Fiskal", "Fiscal")}</h4>
            <p className="mt-2 text-sm text-muted-foreground">{t("Konsumsi pemerintah tumbuh 8,95% (yoy) pada triwulan III 2026 dan konsumsi rumah tangga 5,04%, didukung stimulus dan perlindungan sosial. UMKM beromzet tertentu dapat memakai PPh final 0,5%. Tarif listrik golongan bisnis B-2/TR tetap Rp1.444,70 per kWh.", "Government consumption grew 8.95% (yoy) in Q3 2026 and household consumption 5.04%, supported by stimulus and social protection. Qualifying MSMEs can use the 0.5% final income tax. The B-2/TR business electricity tariff stays at Rp1,444.70 per kWh.")}</p>
            <Source>{t("BPS dan Kementerian Keuangan, Triwulan III 2026; Kementerian Keuangan, PP No. 55 Tahun 2022; Kementerian ESDM/PLN, Triwulan IV 2026", "BPS and Ministry of Finance, Q3 2026; Ministry of Finance, Government Regulation No. 55 of 2022; Ministry of Energy/PLN, Q4 2026")}</Source>
            <p className="mt-4 text-sm text-muted-foreground">
  {t(
    "Realisasi defisit APBN 2026: Rp464,7 triliun atau sekitar 1,80% terhadap PDB hingga akhir November 2026 (Kementerian Keuangan, Desember 2026).",
    "2026 state budget (APBN) deficit realisation: Rp464.7 trillion or around 1.80% of GDP through late November 2026 (Ministry of Finance, December 2026)."
  )}
</p>
          </Card>
        </div>
      </Block>

      <Block tone="soft" title={t("Strategi kami di setiap kondisi ekonomi", "Our strategy in every economic climate")} desc={t("Ekonomi berada di fase ekspansi dengan tekanan biaya dari nilai tukar dan suku bunga.", "The economy is in an expansion phase with cost pressure from the exchange rate and interest rates.")}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { f: t("Ekspansi (saat ini)", "Expansion (now)"), d: t("Permintaan makan-minum naik: tambah kapasitas bertahap lewat sewa, bukan beli.", "Food service demand is rising: add capacity gradually by leasing, not buying."), on: true },
            { f: t("Puncak", "Peak"), d: t("Kunci kontrak pemasok dan tarif, hindari utang baru berbunga tinggi.", "Lock in supplier contracts and rates, avoid new high-interest debt.") },
            { f: t("Kontraksi", "Contraction"), d: t("Fokus pelanggan inti, paket hemat, tekan biaya tetap.", "Focus on core customers, value bundles, trim fixed costs.") },
            { f: t("Pemulihan", "Recovery"), d: t("Rekrut kembali dan buka rute baru lebih awal dari pesaing.", "Rehire and open new routes ahead of competitors.") },
          ].map((c) => (
            <Card key={c.f} className={c.on ? "border-2 border-navy p-5" : "p-5"}><h4 className="font-bold text-navy">{c.f}</h4><p className="mt-2 text-sm text-muted-foreground">{c.d}</p></Card>
          ))}
        </div>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-border bg-card">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-navy text-primary-foreground"><tr><th className="px-5 py-3">{t("Kondisi", "Condition")}</th><th className="px-5 py-3">{t("Dampak ke IceRoute", "Impact on IceRoute")}</th><th className="px-5 py-3">{t("Respons strategi", "Strategic response")}</th></tr></thead>
            <tbody>
              {[
                [t("Inflasi 3,01%, pangan bergejolak 5,23%", "Inflation 3.01%, volatile food 5.23%"), t("Biaya bahan mitra naik, daya beli tertekan", "Partner input costs rise, purchasing power squeezed"), t("Tahan tarif dasar sampai Maret 2027; tawarkan paket hemat", "Hold base rates until March 2027; offer value bundles")],
                [t("BI-Rate 6,00%", "BI-Rate 6.00%"), t("Biaya pinjaman armada lebih mahal", "Fleet borrowing costs more"), t("Sewa operasional armada; tunda pembelian aset besar", "Operating leases for fleet; defer large asset purchases")],
                [t("Rupiah Rp18.392 per dolar AS", "Rupiah at Rp18,392 per US dollar"), t("Harga suku cadang pendingin dan sensor impor naik", "Imported refrigeration parts and sensors cost more"), t("Stok suku cadang kritis; cari pemasok lokal", "Stock critical spares; source locally")],
                [t("PDB tumbuh 5,47%", "GDP growth 5.47%"), t("Permintaan makanan siap masak menguat", "Demand for ready-to-cook food strengthens"), t("Perluas jangkauan sameday dan fulfillment", "Expand same-day reach and fulfillment")],
              ].map((r) => (<tr key={r[0]} className="border-t border-border"><td className="px-5 py-3 font-semibold">{r[0]}</td><td className="px-5 py-3 text-muted-foreground">{r[1]}</td><td className="px-5 py-3">{r[2]}</td></tr>))}
            </tbody>
          </table>
        </div>
        <Source>{t("kondisi makro — BPS dan Bank Indonesia, November 2026; kolom dampak dan respons adalah analisis internal", "macro conditions — BPS and Bank Indonesia, November 2026; impact and response columns are internal analysis")}</Source>
      </Block>

      <Block sim title={t("Sewa atau beli cold storage?", "Rent or buy cold storage?")} desc={t("Kebutuhan 10 palet beku selama 5 tahun untuk sebuah UMKM menengah.", "A need for 10 frozen pallets over 5 years for a mid-sized MSME.")}>
        <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <Card>
            <div className="flex flex-wrap items-center justify-between gap-2"><h4 className="font-bold">{t("Biaya kumulatif (Rp juta)", "Cumulative cost (Rp million)")}</h4><SimBadge /></div>
            <div className="mt-4"><SimpleLine data={sewaBeli} x="bulan" lines={[{ key: "sewa", label: t("Sewa", "Rent") }, { key: "beli", label: t("Beli", "Buy"), color: "var(--chart-3)" }]} height={300} /></div>
            <p className="mt-2 text-center text-xs text-muted-foreground">{t("Sumbu datar: bulan ke-", "Horizontal axis: month")}</p>
          </Card>
          <Card>
            <h4 className="font-bold">{t("Hitungan", "The numbers")}</h4>
            <ul className="mt-3 space-y-2 text-sm">
              {[
                [t("Sewa 10 palet", "Rent 10 pallets"), t("Rp14,5 juta / bulan", "Rp14.5 million / month")],
                [t("Beli cold room 20 kaki", "Buy a 20-ft cold room"), t("Rp285 juta di muka", "Rp285 million upfront")],
                [t("Listrik ±2.900 kWh", "Electricity ±2,900 kWh"), t("Rp4,19 juta / bulan", "Rp4.19 million / month")],
                [t("Perawatan, asuransi, lain-lain", "Maintenance, insurance, other"), t("Rp2,41 juta / bulan", "Rp2.41 million / month")],
                [t("Titik impas beli", "Buy break-even"), t("bulan ke-36", "month 36")],
              ].map((r) => (<li key={r[0]} className="flex justify-between gap-3 border-b border-border pb-2 last:border-0 last:font-bold"><span>{r[0]}</span><span className="text-right font-mono">{r[1]}</span></li>))}
            </ul>
            <p className="mt-4 text-sm text-muted-foreground">{t("Kesimpulan: untuk kebutuhan di bawah 3 tahun atau volume yang belum stabil, sewa lebih murah dan lebih luwes. Membeli baru menguntungkan bila volume stabil lebih dari 3 tahun dan modal tersedia tanpa pinjaman berbunga tinggi.", "Conclusion: for needs under 3 years or unstable volume, renting is cheaper and more flexible. Buying only pays off when volume is stable beyond 3 years and capital is available without high-interest loans.")}</p>
            <Source>{t("tarif listrik B-2/TR Rp1.444,70 per kWh — Kementerian ESDM/PLN, Triwulan IV 2026; angka lain adalah simulasi", "B-2/TR electricity tariff Rp1,444.70 per kWh — Ministry of Energy/PLN, Q4 2026; other figures are simulated")}</Source>
          </Card>
        </div>
      </Block>

      <Block tone="soft" title={t("Artikel terbaru", "Latest articles")}>
        <div className="grid gap-5 md:grid-cols-3">
          {posts.map((p) => (
            <article key={p.title} className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
              <img src={p.img} alt="" loading="lazy" width={1472} height={1104} className="aspect-16/10 w-full object-cover" />
              <div className="flex flex-1 flex-col p-5">
                <p className="font-mono text-xs text-ring">{p.date}</p>
                <h4 className="mt-2 text-lg font-bold">{p.title}</h4>
                <p className="mt-2 text-sm text-muted-foreground">{p.excerpt}</p>
                <details className="mt-3 text-sm">
                  <summary className="cursor-pointer font-bold text-navy">{t("Baca selengkapnya", "Read more")}</summary>
                  <p className="mt-2 leading-relaxed">{p.body}</p>
                </details>
              </div>
            </article>
          ))}
        </div>
      </Block>
    </>
  );
}
