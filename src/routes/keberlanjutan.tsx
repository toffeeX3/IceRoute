import { createFileRoute } from "@tanstack/react-router";
import { HandHeart, Leaf, Scale, ShieldCheck, Users } from "lucide-react";

import { AnchorHeading, Block, Card, PageHero, SimBadge } from "@/components/site/ui";
import { useLang } from "@/lib/i18n";
import { pageHead } from "@/lib/seo";
import keberlanjutanHeroImg from "@/assets/keberlanjutan.jpeg";

export const Route = createFileRoute("/keberlanjutan")({
  head: () => pageHead("Keberlanjutan", "Kode etik, program CSR, laporan ESG, dan target keberlanjutan IceRoute sebagai perusahaan logistik cold chain."),
  component: Page,
});

function Page() {
  const { t } = useLang();
  return (
    <>
      <section
        className="relative isolate overflow-hidden bg-navy-gradient text-primary-foreground"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(10, 28, 56, 0.88) 0%, rgba(10, 28, 56, 0.62) 55%, rgba(10, 28, 56, 0.35) 100%), url(${keberlanjutanHeroImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center 30%",
        }}
      >
        <div className="hero-in container-x py-16 sm:py-20">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky">
            {t("Keberlanjutan", "Sustainability")}
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold sm:text-5xl">
            {t("Menjaga dingin tanpa memanaskan bumi", "Keeping the cold without warming the planet")}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-primary-foreground/85 sm:text-lg">
            {t(
              "Rantai dingin memakai banyak energi. Kami bertanggung jawab atas dampaknya — pada lingkungan, pada orang, dan pada cara kami berbisnis.",
              "Cold chains use a lot of energy. We take responsibility for their impact — on the environment, on people, and on how we do business.",
            )}
          </p>
        </div>
      </section>
      <AnchorHeading k="esg" desc={t("Prinsip yang kami pegang, pilihan sulit yang kami hadapi, dan hasil yang kami ukur.", "The principles we hold, the hard choices we face and the results we measure.")} />

      <Block title={t("Kode etik", "Code of ethics")}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { h: t("Jujur soal suhu", "Honest about temperature"), d: t("Data suhu tidak pernah diubah. Penyimpangan dilaporkan ke pelanggan sebelum mereka bertanya.", "Temperature data is never altered. Excursions are reported to customers before they ask.") },
            { h: t("Tarif yang adil", "Fair pricing"), d: t("Tarif sama untuk semua mitra pada kelas volume yang sama; tanpa biaya tersembunyi.", "The same rates for all partners in the same volume tier; no hidden fees.") },
            { h: t("Tanpa suap dan gratifikasi", "No bribery or gratuities"), d: t("Hadiah di atas Rp250.000 ditolak atau dilaporkan ke direksi.", "Gifts above Rp250,000 are refused or reported to the directors.") },
            { h: t("Menjaga data pelanggan", "Protecting customer data"), d: t("Data pesanan dan alamat hanya dipakai untuk pengiriman.", "Order and address data is used for delivery only.") },
            { h: t("Menghormati kurir mitra", "Respecting partner couriers"), d: t("Bagi hasil transparan, tanpa pemotongan sepihak.", "Transparent revenue sharing, no unilateral deductions.") },
            { h: t("Persaingan sehat", "Fair competition"), d: t("Tidak menjelekkan pesaing dan tidak ikut kesepakatan harga.", "No disparaging competitors and no price-fixing.") },
          ].map((c) => (<Card key={c.h} className="p-5"><ShieldCheck className="size-5 text-ring" /><h4 className="mt-2 font-bold">{c.h}</h4><p className="mt-1 text-sm text-muted-foreground">{c.d}</p></Card>))}
        </div>
      </Block>

      <Block tone="soft" sim title={t("Saat keputusan tidak mudah", "When the decision isn't easy")} desc={t("Tiga situasi nyata dari masa pilot dan cara kami memutuskannya.", "Three real situations from the pilot and how we decided.")}>
        <div className="grid gap-5 lg:grid-cols-3">
          {[
            { d: t("Sensor mencatat suhu naik ke −14,6°C selama beberapa menit. Produk masih beku dan pelanggan tidak akan tahu.", "A sensor logged a rise to −14.6°C for a few minutes. The product was still frozen and the customer would never know."), s: t("Tetap dilaporkan di halaman lacak, ongkir dipotong 50%, dan SOP transit diperbaiki.", "It was still reported on the tracking page, shipping was discounted 50%, and the transit SOP was fixed.") },
            { d: t("Calon pelanggan besar meminta harga khusus yang lebih rendah dari mitra UMKM lama, dengan syarat dirahasiakan.", "A large prospect asked for a special price below long-standing MSME partners, on condition of secrecy."), s: t("Ditawarkan diskon volume resmi yang berlaku untuk semua; pelanggan tetap bergabung dengan volume lebih kecil.", "We offered the official volume discount open to everyone; the customer still joined with a smaller volume.") },
            { d: t("Menjelang Lebaran, pesanan melonjak. Kurir bersedia bekerja 14 jam per hari demi insentif.", "Before Eid, orders surged. Couriers were willing to work 14-hour days for incentives."), s: t("Jam kerja dibatasi 10 jam, kurir tambahan direkrut sementara, sebagian pesanan dijadwal ulang.", "Shifts were capped at 10 hours, temporary couriers were hired and some orders rescheduled.") },
          ].map((c, i) => (
            <Card key={i}>
              <Scale className="size-5 text-ring" />
              <p className="mt-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">{t("Dilema", "Dilemma")}</p>
              <p className="mt-1 text-sm">{c.d}</p>
              <p className="mt-4 font-mono text-xs uppercase tracking-wider text-success">{t("Solusi", "Solution")}</p>
              <p className="mt-1 text-sm font-medium">{c.s}</p>
            </Card>
          ))}
        </div>
      </Block>

      <Block sim title={t("Program sosial kami", "Our community programmes")}>
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { Icon: HandHeart, h: t("Dingin Berbagi", "Dingin Berbagi"), d: t("Mengantar gratis makanan beku layak konsumsi dari mitra ke 3 panti asuhan di Jakarta Timur.", "Free delivery of surplus frozen food from partners to 3 orphanages in East Jakarta."), n: t("1.240 kg tersalurkan", "1,240 kg delivered") },
            { Icon: Users, h: t("Kelas UMKM Naik Kelas", "MSME Scale-Up Classes"), d: t("Pelatihan gratis kemasan, harga pokok, dan izin edar untuk pelaku usaha rumahan.", "Free training on packaging, costing and permits for home-based businesses."), n: t("126 peserta, 9 kelas", "126 participants, 9 classes") },
            { Icon: Leaf, h: t("Balik Boks", "Balik Boks"), d: t("Boks insulasi dan ice gel bekas dijemput kembali untuk dipakai ulang.", "Used insulated boxes and ice gel are collected for reuse."), n: t("62% boks kembali", "62% of boxes returned") },
          ].map((c) => (
            <Card key={c.h}><c.Icon className="size-6 text-ring" /><h4 className="mt-3 text-lg font-bold">{c.h}</h4><p className="mt-2 text-sm text-muted-foreground">{c.d}</p><p className="mt-3 flex flex-wrap items-center gap-2 font-bold text-navy">{c.n} <SimBadge /></p></Card>
          ))}
        </div>
      </Block>

      <Block tone="dark" sim title={t("Laporan ESG 2026", "ESG report 2026")} desc={t("Periode Maret–November 2026.", "Period March–November 2026.")}>
        <div className="grid gap-5 lg:grid-cols-3">
          {[
            { k: "E", h: "Environmental", rows: [[t("Listrik hub", "Hub electricity"), "26.400 kWh"], [t("Emisi per kiriman", "Emissions per shipment"), "0,82 kg CO₂e"], [t("Refrigeran", "Refrigerant"), t("R-290, tanpa kebocoran tercatat", "R-290, no leaks recorded")], [t("Kemasan dipakai ulang", "Packaging reused"), "62%"]] },
            { k: "S", h: "Social", rows: [[t("Karyawan & kurir mitra", "Employees & partner couriers"), "14 + 22"], [t("Karyawan perempuan", "Women employees"), "43%"], [t("Jam pelatihan per orang", "Training hours per person"), "32"], [t("Kecelakaan kerja berat", "Serious accidents"), "0"]] },
            { k: "G", h: "Governance", rows: [[t("Rapat direksi", "Board meetings"), t("Bulanan", "Monthly")], [t("Laporan keuangan", "Financial statements"), t("Ditinjau akuntan publik", "Reviewed by a public accountant")], [t("Pelanggaran kode etik", "Code of ethics breaches"), "0"], [t("Kepatuhan pajak", "Tax compliance"), t("Lapor tepat waktu", "Filed on time")]] },
          ].map((c) => (
            <div key={c.k} className="rounded-2xl bg-primary-foreground/10 p-6">
              <div className="flex items-center gap-3"><span className="flex size-11 items-center justify-center rounded-xl bg-sky text-xl font-extrabold text-navy-deep">{c.k}</span><h4 className="text-lg font-bold">{c.h}</h4></div>
              <dl className="mt-4 space-y-3 text-sm">
                {c.rows.map((r) => (<div key={r[0]} className="flex justify-between gap-3 border-b border-primary-foreground/15 pb-2 last:border-0"><dt className="text-primary-foreground/75">{r[0]}</dt><dd className="text-right font-semibold">{r[1]}</dd></div>))}
              </dl>
              <SimBadge className="mt-3 text-primary-foreground" />
            </div>
          ))}
        </div>
      </Block>

      <Block sim title={t("Target 1 dan 3 tahun", "1-year and 3-year targets")}>
        <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-soft">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-navy text-primary-foreground"><tr>{[t("Indikator", "Indicator"), t("Saat ini (2026)", "Now (2026)"), t("Target 1 tahun (2027)", "1-year target (2027)"), t("Target 3 tahun (2029)", "3-year target (2029)")].map((h) => (<th key={h} className="px-5 py-3">{h}</th>))}</tr></thead>
            <tbody>
              {[
                [t("Emisi per kiriman", "Emissions per shipment"), "0,82 kg CO₂e", "0,70 kg CO₂e", "0,45 kg CO₂e"],
                [t("Listrik dari tenaga surya", "Electricity from solar"), "0%", "10%", "30%"],
                [t("Armada motor listrik", "Electric motorbike fleet"), "0%", "25%", "70%"],
                [t("Kemasan dipakai ulang", "Packaging reused"), "62%", "75%", "90%"],
                [t("Mitra UMKM dilatih", "MSME partners trained"), "126", "400", "1.500"],
                [t("Kecelakaan kerja berat", "Serious accidents"), "0", "0", "0"],
              ].map((r) => (<tr key={r[0]} className="border-t border-border"><td className="px-5 py-3 font-semibold">{r[0]}</td><td className="px-5 py-3 font-mono">{r[1]}</td><td className="px-5 py-3 font-mono font-bold text-navy">{r[2]}</td><td className="px-5 py-3 font-mono font-bold text-success">{r[3]}</td></tr>))}
            </tbody>
          </table>
        </div>
      </Block>
    </>
  );
}
