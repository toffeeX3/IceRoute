import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, HardHat, HeartPulse, MapPin, Sparkles, Users, Wallet } from "lucide-react";

import teamImg from "@/assets/team-work.jpg";
import { AnchorHeading, Block, btnPrimary, Card, PageHero, Placeholder, SimBadge, Source, Timeline } from "@/components/site/ui";
import { useLang } from "@/lib/i18n";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/karier")({
  head: () => pageHead("Karier", "Bergabung dengan IceRoute: budaya kerja, lowongan, alur seleksi, pelatihan, kompensasi, dan keselamatan kerja."),
  component: Page,
});

function Page() {
  const { t } = useLang();
  const jobs = [
    { title: t("Kurir Rantai Dingin (Mitra)", "Cold Chain Courier (Partner)"), type: t("Kemitraan", "Partnership"), loc: "Jakarta Timur · Bekasi", pay: t("Rp4,8–6,5 juta / bulan (bagi hasil + insentif)", "Rp4.8–6.5 million / month (revenue share + incentives)"), n: 6 },
    { title: t("Staf Gudang Cold Storage", "Cold Storage Warehouse Staff"), type: t("Penuh waktu", "Full-time"), loc: "Hub Cakung", pay: t("Rp5,6–6,2 juta / bulan", "Rp5.6–6.2 million / month"), n: 2 },
    { title: t("Customer Success Officer", "Customer Success Officer"), type: t("Penuh waktu", "Full-time"), loc: "Hub Cakung · hybrid", pay: t("Rp6–7,5 juta / bulan", "Rp6–7.5 million / month"), n: 1 },
    { title: t("Magang Pendamping UMKM", "MSME Support Intern"), type: t("Magang 4 bulan", "4-month internship"), loc: "Jakarta", pay: t("Uang saku Rp2,5 juta / bulan", "Rp2.5 million / month allowance"), n: 3 },
  ];

  return (
    <>
      <PageHero image={teamImg} eyebrow={t("Karier", "Careers")} title={t("Kerja dingin, hati hangat", "Cold work, warm hearts")} desc={t("Kami tim kecil yang sedang tumbuh. Setiap orang di sini ikut menentukan bagaimana UMKM pangan Jakarta mengirim barangnya.", "We are a small, growing team. Everyone here helps shape how Jakarta's food MSMEs ship their goods.")}>
        <a href="#lowongan" className={btnPrimary}>{t("Lihat Lowongan", "See Openings")}</a>
      </PageHero>

      <AnchorHeading k="sdm" desc={t("Cara kami merencanakan, merekrut, mengembangkan, menggaji, dan melindungi orang-orang kami.", "How we plan for, recruit, develop, pay and protect our people.")} />

      <Block sim title={t("Budaya kerja dan benefit", "Work culture and benefits")}>
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { h: t("Jaga rantai", "Keep the chain"), d: t("Satu kelalaian memutus rantai dingin. Kami saling mengingatkan tanpa menyalahkan.", "One lapse breaks the cold chain. We remind each other without blame.") },
              { h: t("Terbuka soal angka", "Open with numbers"), d: t("Kinerja dan keuangan dibagikan ke seluruh tim setiap bulan.", "Performance and finances are shared with the whole team monthly.") },
              { h: t("Pelanggan kecil, perhatian besar", "Small customers, big care"), d: t("Mitra dengan 3 paket dilayani sama baiknya dengan 300 paket.", "A partner with 3 parcels gets the same care as one with 300.") },
              { h: t("Terus belajar", "Keep learning"), d: t("Dua jam belajar bersama setiap Jumat sore.", "Two hours of shared learning every Friday afternoon.") },
            ].map((c) => (<Card key={c.h} className="p-5"><Sparkles className="size-5 text-ring" /><h4 className="mt-2 font-bold">{c.h}</h4><p className="mt-1 text-sm text-muted-foreground">{c.d}</p></Card>))}
          </div>
          <Card className="bg-navy text-primary-foreground">
            <h4 className="text-lg font-bold">Benefit</h4>
            <ul className="mt-4 space-y-3 text-sm text-primary-foreground/85">
              <li className="flex gap-3"><HeartPulse className="size-5 shrink-0 text-sky" />{t("BPJS Kesehatan dan BPJS Ketenagakerjaan sejak hari pertama", "National health and employment insurance (BPJS) from day one")}</li>
              <li className="flex gap-3"><Wallet className="size-5 shrink-0 text-sky" />{t("THR, bonus kinerja kuartalan, dan tunjangan makan", "Holiday allowance, quarterly performance bonus and meal allowance")}</li>
              <li className="flex gap-3"><HardHat className="size-5 shrink-0 text-sky" />{t("Jaket dan sarung tangan ruang beku, sepatu keselamatan", "Freezer jackets and gloves, safety shoes")}</li>
              <li className="flex gap-3"><BookOpen className="size-5 shrink-0 text-sky" />{t("Anggaran belajar Rp1,5 juta per orang per tahun", "Rp1.5 million learning budget per person per year")}</li>
              <li className="flex gap-3"><Users className="size-5 shrink-0 text-sky" />{t("Diskon 30% produk mitra UMKM", "30% discount on MSME partner products")}</li>
            </ul>
          </Card>
        </div>
      </Block>

      <Block tone="soft" sim title={t("Rencana pertumbuhan tim", "Team growth plan")} desc={t("Kebutuhan tenaga kerja dihitung dari target volume kiriman.", "Headcount needs are derived from shipment volume targets.")}>
        <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-soft">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-navy text-primary-foreground"><tr>{[t("Fungsi", "Function"), t("Des 2026", "Dec 2026"), t("Target Des 2027", "Target Dec 2027"), t("Dasar perhitungan", "Basis")].map((h) => (<th key={h} className="px-5 py-3">{h}</th>))}</tr></thead>
            <tbody>
              {[
                [t("Kurir mitra", "Partner couriers"), "22", "60", t("1 kurir per 18 kiriman per hari", "1 courier per 18 shipments a day")],
                [t("Staf gudang", "Warehouse staff"), "4", "10", t("1 staf per 6 palet aktif, 2 shift", "1 staff per 6 active pallets, 2 shifts")],
                [t("Layanan pelanggan", "Customer service"), "2", "5", t("1 petugas per 50 mitra aktif", "1 officer per 50 active partners")],
                [t("Penjualan & komunitas", "Sales & community"), "3", "6", t("Pembukaan hub Tangerang", "Tangerang hub opening")],
                [t("Teknologi", "Technology"), "1", "3", t("Peluncuran aplikasi mitra", "Partner app launch")],
              ].map((r) => (<tr key={r[0]} className="border-t border-border"><td className="px-5 py-3 font-semibold">{r[0]}</td><td className="px-5 py-3 font-mono">{r[1]}</td><td className="px-5 py-3 font-mono font-bold text-navy">{r[2]}</td><td className="px-5 py-3 text-muted-foreground">{r[3]}</td></tr>))}
            </tbody>
          </table>
        </div>
      </Block>

      <Block id="lowongan" sim title={t("Lowongan", "Open positions")}>
        <div className="grid gap-4 md:grid-cols-2">
          {jobs.map((j) => (
            <Card key={j.title}>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h4 className="text-lg font-bold">{j.title}</h4>
                <SimBadge />
              </div>
              <div className="mt-2 flex flex-wrap gap-2 text-xs">
                <span className="rounded-full bg-sky-soft px-2.5 py-1 font-semibold text-navy">{j.type}</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1"><MapPin className="size-3" />{j.loc}</span>
                <span className="rounded-full bg-muted px-2.5 py-1">{j.n} {t("posisi", "openings")}</span>
              </div>
              <p className="mt-3 text-sm font-semibold text-navy">{j.pay}</p>
              <Link to="/hubungi-kami" className="mt-4 inline-block text-sm font-bold text-navy underline underline-offset-4">{t("Lamar lewat halaman kontak", "Apply via the contact page")}</Link>
            </Card>
          ))}
        </div>
      </Block>

      <Block tone="soft" title={t("Alur seleksi", "Selection process")} desc={t("Rata-rata selesai dalam 10 hari kerja.", "Typically completed within 10 business days.")}>
        <div className="grid gap-8 lg:grid-cols-2">
          <Timeline items={[
            { tag: t("Hari 1–3", "Day 1–3"), title: t("Seleksi berkas", "Application screening"), desc: t("CV dan jawaban singkat tiga pertanyaan.", "CV and short answers to three questions.") },
            { tag: t("Hari 4–5", "Day 4–5"), title: t("Wawancara HR", "HR interview"), desc: t("30 menit daring tentang motivasi dan nilai kerja.", "30 minutes online on motivation and work values.") },
            { tag: t("Hari 6–7", "Day 6–7"), title: t("Tes praktik", "Practical test"), desc: t("Simulasi kerja: penanganan paket beku atau studi kasus.", "Work simulation: frozen parcel handling or a case study.") },
          ]} />
          <Timeline items={[
            { tag: t("Hari 8", "Day 8"), title: t("Wawancara pengguna", "Hiring manager interview"), desc: t("Bertemu calon atasan dan rekan tim di hub.", "Meet your future lead and teammates at the hub.") },
            { tag: t("Hari 9", "Day 9"), title: t("Pemeriksaan kesehatan & referensi", "Health & reference check"), desc: t("Wajib untuk posisi ruang beku dan pengemudi.", "Required for freezer room and driver positions.") },
            { tag: t("Hari 10", "Day 10"), title: t("Penawaran & orientasi", "Offer & onboarding"), desc: t("Kontrak, lalu orientasi 3 hari termasuk pelatihan K3.", "Contract, then a 3-day orientation including safety training.") },
          ]} />
        </div>
      </Block>

      <Block sim title={t("Pelatihan dan pengembangan", "Training and development")}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [t("Orientasi rantai dingin", "Cold chain orientation"), t("3 hari untuk semua karyawan baru.", "3 days for all new hires.")],
            [t("Penanganan pangan beku", "Frozen food handling"), t("Sertifikasi internal, diperbarui tiap tahun.", "Internal certification, renewed yearly.")],
            [t("Berkendara aman", "Safe riding"), t("Pelatihan defensive riding tiap 6 bulan.", "Defensive riding training every 6 months.")],
            [t("Jalur karier", "Career path"), t("Kurir → kurir senior → koordinator rute → supervisor.", "Courier → senior courier → route coordinator → supervisor.")],
          ].map((c) => (<Card key={c[0]} className="p-5"><h4 className="font-bold">{c[0]}</h4><p className="mt-1 text-sm text-muted-foreground">{c[1]}</p></Card>))}
        </div>
        <p className="mt-4 text-sm text-muted-foreground">{t("Rata-rata 32 jam pelatihan per karyawan sepanjang 2026.", "An average of 32 training hours per employee in 2026.")}</p>
      </Block>

      <Block tone="soft" sim title={t("Kompensasi", "Compensation")}>
        <div className="grid gap-5 md:grid-cols-3">
          <Card><h4 className="font-bold text-navy">{t("Finansial langsung", "Direct financial")}</h4><p className="mt-2 text-sm text-muted-foreground">{t("Gaji pokok minimal setara upah minimum provinsi, insentif ketepatan waktu, bonus kuartalan hingga 1 kali gaji.", "Base pay at least equal to the provincial minimum wage, on-time incentives, quarterly bonus up to 1 month's pay.")}</p></Card>
          <Card><h4 className="font-bold text-navy">{t("Finansial tidak langsung", "Indirect financial")}</h4><p className="mt-2 text-sm text-muted-foreground">{t("BPJS, THR, tunjangan makan dan pulsa, cuti tahunan 12 hari.", "BPJS, holiday allowance, meal and phone allowance, 12 days of annual leave.")}</p></Card>
          <Card><h4 className="font-bold text-navy">{t("Nonfinansial", "Non-financial")}</h4><p className="mt-2 text-sm text-muted-foreground">{t("Penghargaan “Penjaga Rantai” bulanan, jam kerja luwes untuk staf kantor, kesempatan naik jabatan dari dalam.", "Monthly “Chain Keeper” award, flexible hours for office staff, promotion from within.")}</p></Card>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
  {t(
    "Upah Minimum Provinsi DKI Jakarta yang berlaku: Rp5.729.876 per bulan untuk tahun 2026, dan ditetapkan naik menjadi Rp6.136.941 per bulan untuk tahun 2027 (Pemprov DKI Jakarta, November 2026).",
    "Applicable DKI Jakarta Provincial Minimum Wage (UMP): Rp5,729,876 per month for 2026, and set to rise to Rp6,136,941 per month for 2027 (DKI Jakarta Provincial Government, November 2026)."
  )}
</p>
      </Block>

      <Block title={t("Keselamatan dan hubungan kerja", "Safety and employment relations")}>
        <div className="grid gap-5 md:grid-cols-2">
          <Card>
            <h4 className="text-lg font-bold">{t("Hubungan kerja", "Employment relations")}</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>• {t("Perjanjian kerja tertulis untuk semua karyawan; perjanjian kemitraan yang jelas untuk kurir.", "Written employment contracts for all staff; clear partnership agreements for couriers.")}</li>
              <li>• {t("Forum karyawan bulanan dan kotak saran anonim.", "Monthly staff forum and an anonymous suggestion box.")}</li>
              <li>• {t("Penyelesaian keluhan berjenjang: atasan, HR, lalu direksi dalam 7 hari.", "Tiered grievance handling: supervisor, HR, then directors within 7 days.")}</li>
            </ul>
            <Source>{t("acuan ketenagakerjaan — Pemerintah RI, UU No. 13 Tahun 2003 jo. UU No. 6 Tahun 2023", "labour law reference — Government of Indonesia, Law No. 13 of 2003 as amended by Law No. 6 of 2023")}</Source>
          </Card>
          <Card>
            <div className="flex flex-wrap items-center gap-2"><h4 className="text-lg font-bold">{t("Keselamatan dan kesehatan kerja (K3)", "Occupational safety and health")}</h4></div>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>• {t("Maksimal 20 menit di ruang beku, lalu jeda 10 menit di ruang hangat.", "A maximum of 20 minutes in the freezer room, then a 10-minute break in a warm room.")}</li>
              <li>• {t("APD wajib: jaket termal, sarung tangan, sepatu antiselip, helm SNI untuk kurir.", "Mandatory PPE: thermal jacket, gloves, non-slip shoes, certified helmets for couriers.")}</li>
              <li>• {t("Tombol darurat dan pintu ruang beku yang bisa dibuka dari dalam.", "Emergency button and freezer doors that open from the inside.")}</li>
              <li>• {t("Batas angkat manual 25 kg; di atas itu pakai troli.", "25 kg manual lifting limit; trolleys above that.")}</li>
            </ul>
            <p className="mt-3 flex flex-wrap items-center gap-2 text-sm font-semibold text-navy">{t("0 kecelakaan kerja berat sejak Maret 2026", "0 serious workplace accidents since March 2026")} <SimBadge /></p>
            <Source>{t("acuan keselamatan kerja — Pemerintah RI, UU No. 1 Tahun 1970", "occupational safety reference — Government of Indonesia, Law No. 1 of 1970")}</Source>
          </Card>
        </div>
      </Block>
    </>
  );
}
