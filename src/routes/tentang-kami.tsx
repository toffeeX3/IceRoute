import { createFileRoute } from "@tanstack/react-router";
import { Check, Eye, Flag, Target } from "lucide-react";

import teamImg from "@/assets/team-work.jpg";
import { AnchorHeading, Block, Card, PageHero, Placeholder, SimBadge, Source } from "@/components/site/ui";
import { useLang } from "@/lib/i18n";
import { pageHead } from "@/lib/seo";
import { COMPANY, TEAM } from "@/lib/site";

export const Route = createFileRoute("/tentang-kami")({
  head: () => pageHead("Tentang Kami", "Cerita, visi, misi, tim pendiri, legalitas, dan cara IceRoute dikelola sebagai startup logistik cold chain di Jakarta."),
  component: Page,
});

function Page() {
  const { t } = useLang();

  const swot = [
    { h: t("Kekuatan", "Strengths"), c: "bg-navy text-primary-foreground", i: [t("Tarif per paket tanpa minimum", "Per-parcel pricing with no minimum"), t("Pelacakan suhu terbuka untuk pelanggan", "Temperature tracking open to customers"), t("Tim pendiri lintas keahlian", "Cross-functional founding team")] },
    { h: t("Kelemahan", "Weaknesses"), c: "bg-sky-soft", i: [t("Modal dan armada masih terbatas", "Limited capital and fleet"), t("Baru satu hub", "Only one hub"), t("Merek belum dikenal luas", "Brand not yet widely known")] },
    { h: t("Peluang", "Opportunities"), c: "bg-sky text-navy-deep", i: [t("Belanja makanan daring terus tumbuh", "Online food shopping keeps growing"), t("Banyak UMKM belum terlayani cold chain", "Many MSMEs unserved by cold chain"), t("Dukungan pemerintah untuk UMKM", "Government support for MSMEs")] },
    { h: t("Ancaman", "Threats"), c: "bg-ice border border-border", i: [t("Pemain besar masuk segmen UMKM", "Large players entering the MSME segment"), t("Kenaikan suku bunga dan pelemahan rupiah", "Rising interest rates and a weaker rupiah"), t("Gangguan listrik dan banjir", "Power cuts and flooding")] },
  ];

  const pestel = [
    { k: "P", h: t("Politik", "Political"), d: t("Program pemberdayaan UMKM dan penyaluran KUR mendukung pasar sasaran kami.", "MSME empowerment programmes and KUR lending support our target market.") },
    { k: "E", h: t("Ekonomi", "Economic"), d: t("Inflasi 3,01% (yoy) dan BI-Rate 6,00% memengaruhi daya beli dan biaya pinjaman.", "Inflation of 3.01% (yoy) and a 6.00% BI-Rate affect purchasing power and borrowing costs."), s: t("BPS dan Bank Indonesia, November 2026", "BPS and Bank Indonesia, November 2026") },
    { k: "S", h: t("Sosial", "Social"), d: t("Keluarga perkotaan makin mengandalkan makanan beku siap masak.", "Urban families rely more and more on ready-to-cook frozen food.") },
    { k: "T", h: t("Teknologi", "Technological"), d: t("Sensor suhu murah dan aplikasi rute membuat cold chain skala kecil layak.", "Low-cost temperature sensors and routing apps make small-scale cold chain viable.") },
    { k: "E", h: t("Lingkungan", "Environmental"), d: t("Refrigeran dan konsumsi listrik menuntut efisiensi energi; risiko banjir Jakarta.", "Refrigerants and electricity use demand energy efficiency; Jakarta flood risk.") },
    { k: "L", h: t("Hukum", "Legal"), d: t("Perizinan berbasis risiko, ketentuan keamanan pangan, dan ketenagakerjaan.", "Risk-based licensing, food safety rules and labour law."), s: t("Pemerintah RI, PP No. 5 Tahun 2021; BPOM, Peraturan BPOM No. 21 Tahun 2021", "Government of Indonesia, Government Regulation No. 5 of 2021; BPOM, BPOM Regulation No. 21 of 2021") },
  ];

  const forms = [
    [t("Perseorangan", "Sole proprietorship"), "1", t("Tidak terbatas", "Unlimited"), t("Paling mudah, modal terbatas", "Easiest, limited capital"), t("Sulit menarik investor", "Hard to attract investors")],
    ["Firma", "≥ 2", t("Tidak terbatas, tanggung renteng", "Unlimited, joint and several"), t("Modal gabungan sekutu", "Partners' pooled capital"), t("Risiko pribadi tinggi", "High personal risk")],
    ["CV", "≥ 2", t("Sekutu aktif tidak terbatas; pasif terbatas", "Active partners unlimited; silent partners limited"), t("Ada sekutu pemodal", "Has capital-only partners"), t("Sekutu aktif tetap menanggung penuh", "Active partners still fully liable")],
    ["PT", "≥ 2", t("Terbatas pada modal disetor", "Limited to paid-up capital"), t("Saham, mudah menerima investor", "Shares, investor-friendly"), t("Tata kelola dan pelaporan lebih ketat", "Stricter governance and reporting")],
    ["BUMN/BUMD", t("Negara/daerah", "State/region"), t("Terbatas", "Limited"), t("Modal negara, layanan publik", "State capital, public service"), t("Tidak relevan untuk startup swasta", "Not relevant for a private startup")],
    [t("Koperasi", "Cooperative"), t("≥ 9 anggota", "≥ 9 members"), t("Terbatas pada simpanan", "Limited to member savings"), t("Dari, oleh, untuk anggota", "By and for members"), t("Keputusan lambat, modal sulit dihimpun cepat", "Slower decisions, slow to raise capital")],
  ];

  const kpi = [
    [t("Kiriman per bulan", "Shipments per month"), "400", "412", 100],
    [t("Ketepatan waktu", "On-time delivery"), "98%", "98,6%", 100],
    [t("Mitra UMKM aktif", "Active MSME partners"), "50", "38", 76],
    [t("Penyimpangan suhu", "Temperature excursions"), "≤ 1%", "0,8%", 100],
    [t("Kepuasan pelanggan (NPS)", "Customer satisfaction (NPS)"), "60", "57", 95],
    [t("Margin kotor", "Gross margin"), "18%", "14,3%", 79],
  ] as const;

  return (
    <>
      <PageHero image={teamImg} eyebrow={t("Tentang Kami", "About Us")} title={t("Lima pendiri, satu keresahan: makanan beku yang sampai lembek", "Five founders, one frustration: frozen food arriving thawed")} desc={t("IceRoute lahir di Jakarta pada Januari 2026 untuk membuat rantai dingin bisa dipakai usaha sekecil apa pun.", "IceRoute was born in Jakarta in January 2026 to make the cold chain usable by even the smallest business.")} />

      <Block title={t("Cerita kami", "Our story")}>
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-4 text-muted-foreground">
            <p>{t("Semua berawal dari usaha dimsum ibu salah satu pendiri kami di Cakung. Pesanan dari luar Jakarta Timur sering ditolak karena tidak ada kurir yang bisa menjamin barang tetap beku. Penyedia cold chain yang ada meminta minimum satu truk.", "It all started with a dimsum business run by one founder's mother in Cakung. Orders from outside East Jakarta were often turned down because no courier could guarantee the goods stayed frozen. Existing cold chain providers asked for a full-truck minimum.")}</p>
            <p>{t("Kami berlima bertemu lewat komunitas wirausaha muda di Jakarta. Berasal dari kampus dan pengalaman yang berbeda, kami memulai dengan dua motor berboks insulasi dan satu ruang beku sewaan. Sembilan bulan kemudian, 38 UMKM mengirim bersama kami setiap minggu.", "The five of us met through a young entrepreneur community in Jakarta. Coming from different campuses and backgrounds, we began with two insulated-box motorbikes and one rented freezer room. Nine months later, 38 MSMEs ship with us every week.")}</p>
            <SimBadge />
          </div>
          <div className="grid gap-4">
            <Card className="flex gap-4 p-5"><Eye className="size-6 shrink-0 text-ring" /><div><h4 className="font-bold">{t("Visi", "Vision")}</h4><p className="mt-1 text-sm text-muted-foreground">{t("Menjadi mitra rantai dingin paling dipercaya UMKM pangan Indonesia.", "To be the cold chain partner Indonesian food MSMEs trust most.")}</p></div></Card>
            <Card className="flex gap-4 p-5"><Flag className="size-6 shrink-0 text-ring" /><div><h4 className="font-bold">{t("Misi", "Mission")}</h4><ul className="mt-1 space-y-1 text-sm text-muted-foreground"><li>• {t("Menyediakan layanan cold chain yang terjangkau dan transparan.", "Provide affordable, transparent cold chain services.")}</li><li>• {t("Mendampingi UMKM naik kelas lewat pelatihan.", "Help MSMEs scale up through training.")}</li><li>• {t("Beroperasi secara etis dan hemat energi.", "Operate ethically and energy-efficiently.")}</li></ul></div></Card>
            <Card className="flex gap-4 p-5"><Target className="size-6 shrink-0 text-ring" /><div><div className="flex flex-wrap items-center gap-2"><h4 className="font-bold">{t("Tujuan bisnis", "Business goals")}</h4><SimBadge /></div><ul className="mt-1 space-y-1 text-sm text-muted-foreground"><li>• {t("Titik impas operasional pada Juni 2027.", "Operational break-even by June 2027.")}</li><li>• {t("250 mitra UMKM aktif pada akhir 2027.", "250 active MSME partners by end of 2027.")}</li><li>• {t("Penyimpangan suhu di bawah 0,5%.", "Temperature excursions below 0.5%.")}</li></ul></div></Card>
          </div>
        </div>
      </Block>

      <AnchorHeading k="lingkungan" desc={t("Faktor di dalam dan di luar perusahaan yang membentuk keputusan kami.", "The factors inside and outside the company that shape our decisions.")} />

      <Block title={t("Kekuatan dan tantangan kami", "Our strengths and challenges")}>
        <div className="grid gap-4 sm:grid-cols-2">
          {swot.map((s) => (
            <div key={s.h} className={"rounded-2xl p-6 " + s.c}>
              <h4 className="text-lg font-bold">{s.h}</h4>
              <ul className="mt-3 space-y-1.5 text-sm">{s.i.map((x) => (<li key={x}>• {x}</li>))}</ul>
            </div>
          ))}
        </div>
      </Block>

      <Block sim title={t("Tim pendiri", "Founding team")}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {TEAM.map((m, i) => {
            const bios = [
              t("Strategi, pendanaan, dan hubungan mitra.", "Strategy, fundraising and partner relations."),
              t("Operasi hub, armada, dan mutu suhu.", "Hub operations, fleet and temperature quality."),
              t("Merek, akuisisi mitra, dan komunitas UMKM.", "Brand, partner acquisition and MSME community."),
              t("Pengelolaan SDM.", "People management."),
              t("Keuangan, pajak.", "Finance, tax."),
            ];
            return (
              <Card key={m.name} className="p-5 text-center">
                {m.photo ? (
                  <img src={m.photo} alt={m.name} loading="lazy" width={96} height={96} className="mx-auto size-24 rounded-full object-cover ring-4 ring-sky-soft" />
                ) : (
                  <span className="mx-auto flex size-24 items-center justify-center rounded-full bg-navy-gradient text-2xl font-extrabold text-sky ring-4 ring-sky-soft">
                    {m.name.split(" ").slice(0, 2).map((w) => w.charAt(0)).join("")}
                  </span>
                )}
                <h4 className="mt-3 font-bold">{m.name}</h4>
                <p className="font-mono text-xs uppercase tracking-wider text-ring">{m.role}</p>
                <p className="mt-2 text-sm text-muted-foreground">{bios[i]}</p>
                <SimBadge className="mt-3" />
              </Card>
            );
          })}
        </div>
      </Block>

      <Block tone="soft" title={t("Faktor luar yang kami pantau", "Outside factors we watch")}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pestel.map((p, i) => (
            <Card key={i} className="p-5">
              <span className="flex size-9 items-center justify-center rounded-lg bg-navy font-extrabold text-sky">{p.k}</span>
              <h4 className="mt-3 font-bold">{p.h}</h4>
              <p className="mt-1 text-sm text-muted-foreground">{p.d}</p>
              {p.s ? <Source>{p.s}</Source> : null}
            </Card>
          ))}
        </div>
      </Block>

      <Block title={t("Persaingan dan tren industri", "Competition and industry trends")}>
        <div className="grid gap-5 lg:grid-cols-2">
          <Card>
            <h4 className="font-bold">{t("Peta pesaing", "Competitor map")}</h4>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[420px] text-left text-sm">
                <thead><tr className="border-b border-border text-xs uppercase text-muted-foreground"><th className="py-2 pr-3">{t("Jenis", "Type")}</th><th className="py-2 pr-3">{t("Kekuatan", "Strength")}</th><th className="py-2">{t("Celah bagi kami", "Our opening")}</th></tr></thead>
                <tbody>
                  {[
                    [t("Penyedia cold chain nasional", "National cold chain providers"), t("Jaringan luas, armada besar", "Wide network, large fleets"), t("Minimum volume tinggi", "High minimum volumes")],
                    [t("Kurir instan aplikasi", "App-based instant couriers"), t("Cepat dan murah", "Fast and cheap"), t("Tanpa kendali suhu", "No temperature control")],
                    [t("Ekspedisi umum", "General expedition"), t("Jangkauan nasional", "National coverage"), t("Tidak menerima barang beku", "Do not accept frozen goods")],
                    [t("Sewa freezer lokal", "Local freezer rental"), t("Dekat dan murah", "Close and cheap"), t("Tanpa pengiriman dan pelacakan", "No delivery or tracking")],
                  ].map((r) => (<tr key={r[0]} className="border-b border-border last:border-0"><td className="py-2 pr-3 font-semibold">{r[0]}</td><td className="py-2 pr-3 text-muted-foreground">{r[1]}</td><td className="py-2">{r[2]}</td></tr>))}
                </tbody>
              </table>
            </div>
          </Card>
          <Card>
            <h4 className="font-bold">{t("Tren yang kami ikuti", "Trends we follow")}</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-success" />{t("Belanja bahan makanan daring dan social commerce.", "Online grocery shopping and social commerce.")}</li>
              <li className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-success" />{t("Tuntutan keterlacakan dan keamanan pangan.", "Demand for traceability and food safety.")}</li>
              <li className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-success" />{t("Kendaraan listrik untuk pengantaran jarak dekat.", "Electric vehicles for short-range delivery.")}</li>
              <li className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-success" />{t("Model sewa aset menggantikan kepemilikan.", "Asset leasing replacing ownership.")}</li>
            </ul>
            <p className="mt-4 text-sm">
  {t(
    "Pertumbuhan industri frozen food nasional: diestimasi mencapai US$ 2,78 miliar (Kementerian UMKM, April 2026), dengan permintaan yang meningkat hingga 35% dalam dua tahun terakhir menurut Asosiasi Produsen Makanan Beku Indonesia (APMBI).",
    "National frozen food industry growth: estimated at US$ 2.78 billion (Ministry of MSMEs, April 2026), with demand rising up to 35% over the past two years according to the Indonesian Frozen Food Producers Association (APMBI)."
  )}
</p>
          </Card>
        </div>
      </Block>

      <Block tone="soft" title={t("Iklim usaha di Indonesia", "Indonesia's business climate")} desc={t("Tiga sistem ekonomi dan posisi Indonesia, tempat kami beroperasi.", "Three economic systems and where Indonesia, our home market, sits.")}>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { h: t("Pasar", "Market"), d: t("Harga dan produksi ditentukan permintaan dan penawaran; peran pemerintah minimal. Mendorong inovasi, tetapi rawan ketimpangan.", "Prices and output are set by supply and demand; government plays a minimal role. Drives innovation but risks inequality.") },
            { h: t("Komando", "Command"), d: t("Pemerintah menentukan apa, berapa, dan untuk siapa barang diproduksi. Merata, tetapi kurang efisien dan minim insentif.", "The government decides what, how much and for whom to produce. More equal, but less efficient with weak incentives.") },
            { h: t("Campuran (Indonesia)", "Mixed (Indonesia)"), d: t("Swasta bebas berusaha, pemerintah mengatur dan turun tangan di sektor penting. Tarif kami ditentukan pasar, sementara tarif listrik, upah minimum, dan keamanan pangan diatur negara.", "Private firms operate freely while the state regulates and intervenes in key sectors. Our rates are market-set, while electricity tariffs, minimum wages and food safety are state-regulated."), on: true },
          ].map((c) => (<Card key={c.h} className={c.on ? "border-2 border-navy" : undefined}><h4 className="text-lg font-bold text-navy">{c.h}</h4><p className="mt-2 text-sm text-muted-foreground">{c.d}</p></Card>))}
        </div>
      </Block>

      <Block title={t("Bagaimana kami menyesuaikan diri", "How we adapt")}>
        <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-soft">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-navy text-primary-foreground"><tr><th className="px-5 py-3">{t("Faktor lingkungan", "Environmental factor")}</th><th className="px-5 py-3">{t("Keputusan kami", "Our decision")}</th></tr></thead>
            <tbody>
              {[
                [t("Tarif listrik bisnis B-2/TR Rp1.444,70 per kWh", "B-2/TR business electricity tariff of Rp1,444.70 per kWh"), t("Memilih ruang beku berinsulasi tebal dan jadwal buka pintu terbatas untuk menekan pemakaian listrik.", "Choosing thickly insulated freezer rooms and limited door-opening schedules to cut electricity use.")],
                [t("BI-Rate naik menjadi 6,00%", "BI-Rate raised to 6.00%"), t("Menyewa van reefer, bukan membeli dengan kredit.", "Leasing reefer vans instead of buying on credit.")],
                [t("Pesaing besar meminta minimum volume", "Large competitors require minimum volumes"), t("Menjual per paket dan per rak sebagai pembeda utama.", "Selling per parcel and per shelf as our core differentiator.")],
                [t("Risiko banjir Jakarta", "Jakarta flood risk"), t("Memilih hub di lantai yang ditinggikan dan menyiapkan genset.", "Choosing a hub with a raised floor and keeping a backup generator.")],
              ].map((r) => (<tr key={r[0]} className="border-t border-border"><td className="px-5 py-3 font-semibold">{r[0]}</td><td className="px-5 py-3 text-muted-foreground">{r[1]}</td></tr>))}
            </tbody>
          </table>
        </div>
        <Source>{t("tarif listrik — Kementerian ESDM/PLN, Triwulan IV 2026; BI-Rate — Bank Indonesia, November 2026", "electricity tariff — Ministry of Energy/PLN, Q4 2026; BI-Rate — Bank Indonesia, November 2026")}</Source>
      </Block>

      <AnchorHeading k="kepemilikan" desc={t("Legalitas kami dan alasan memilih Perseroan Terbatas di antara bentuk usaha lain.", "Our legal standing and why we chose a limited liability company over other forms.")} />

      <Block sim title={t("Legalitas", "Legal standing")}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [t("Nama badan usaha", "Legal name"), COMPANY.legalName],
            [t("Akta pendirian", "Deed of establishment"), t("No. 14, 12 Januari 2026", "No. 14, 12 January 2026")],
            ["NIB", COMPANY.nib],
            ["NPWP", COMPANY.npwp],
            ["KBLI", "52102 · 49431 · 53201"],
            [t("Modal dasar / disetor", "Authorised / paid-up capital"), t("Rp2 miliar / Rp1,2 miliar", "Rp2 billion / Rp1.2 billion")],
            [t("Pemegang saham", "Shareholders"), t("5 pendiri (masing-masing 17%), investor malaikat 15%", "5 founders (17% each), angel investor 15%")],
            [t("Domisili", "Domicile"), COMPANY.addressLines[1]],
          ].map((r) => (<Card key={r[0]} className="p-5"><p className="text-xs text-muted-foreground">{r[0]}</p><p className="mt-1 font-semibold">{r[1]}</p></Card>))}
        </div>
      </Block>

      <Block tone="soft" title={t("Mengapa kami memilih PT", "Why we chose a PT")}>
        <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-soft">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="bg-navy text-primary-foreground"><tr>{[t("Bentuk", "Form"), t("Pemilik", "Owners"), t("Tanggung jawab", "Liability"), t("Modal & ciri", "Capital & traits"), t("Kelemahan bagi kami", "Drawback for us")].map((h) => (<th key={h} className="px-4 py-3">{h}</th>))}</tr></thead>
            <tbody>
              {forms.map((r) => (
                <tr key={r[0]} className={"border-t border-border " + (r[0] === "PT" ? "bg-sky-soft font-medium" : "")}>
                  {r.map((c, i) => (<td key={i} className={"px-4 py-3 " + (i === 0 ? "font-bold text-navy" : "")}>{c}</td>))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Source>{t("ketentuan Perseroan Terbatas — Pemerintah RI, UU No. 40 Tahun 2007 jo. UU No. 6 Tahun 2023; perkoperasian — UU No. 25 Tahun 1992 jo. UU No. 6 Tahun 2023", "limited liability company rules — Government of Indonesia, Law No. 40 of 2007 as amended by Law No. 6 of 2023; cooperatives — Law No. 25 of 1992 as amended by Law No. 6 of 2023")}</Source>
        <Card className="mt-6 bg-navy text-primary-foreground">
          <h4 className="text-lg font-bold">{t("Alasan memilih PT", "Why we chose a PT")}</h4>
          <ul className="mt-3 grid gap-2 text-sm text-primary-foreground/85 sm:grid-cols-2">
            <li>• {t("Tanggung jawab pendiri terbatas pada modal disetor, penting untuk usaha beraset dan berisiko operasional.", "Founders' liability is limited to paid-up capital, important for an asset-heavy business with operational risk.")}</li>
            <li>• {t("Kepemilikan berbentuk saham memudahkan masuknya investor.", "Share-based ownership makes it easy to bring in investors.")}</li>
            <li>• {t("Lebih dipercaya bank, pelanggan korporat, dan mitra sewa armada.", "More trusted by banks, corporate clients and fleet leasing partners.")}</li>
            <li>• {t("Kelangsungan usaha tidak bergantung pada satu pendiri.", "Business continuity does not depend on any single founder.")}</li>
          </ul>
        </Card>
      </Block>

      <AnchorHeading k="manajemen" desc={t("Siapa yang memimpin, bagaimana kami disusun, dan cara kami merencanakan serta menilai hasil.", "Who leads, how we are organised, and how we plan and evaluate results.")} />

      <Block tone="soft" sim title={t("Struktur organisasi", "Organisational structure")} desc={t("Struktur fungsional yang ramping: 5 pendiri, 14 karyawan, 22 kurir mitra.", "A lean functional structure: 5 founders, 14 employees, 22 partner couriers.")}>
        <div className="flex flex-col items-center gap-3">
          <div className="rounded-xl border border-border bg-card px-6 py-3 text-center text-sm font-semibold">{t("RUPS & Komisaris", "Shareholders' Meeting & Commissioner")}</div>
          <div className="h-5 w-0.5 bg-ring" />
          <div className="rounded-xl bg-navy px-8 py-3 text-center font-bold text-primary-foreground">
            <div>CEO · {TEAM[0].name}</div>
            {/* Kalau CEO juga mau dikasih NIM, tinggal aktifkan baris di bawah: */}
            <div className="mt-0.5 font-mono text-[11px] font-normal text-primary-foreground/75">NIM 1721626038</div>
          </div>
          <div className="h-5 w-0.5 bg-ring" />
          <div className="grid w-full gap-4 border-t-2 border-ring pt-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                r: "COO",
                n: TEAM[1].name,
                nim: "1721626070",
                u: [
                  t("Supervisor Hub (1)", "Hub Supervisor (1)"),
                  t("Staf gudang (4)", "Warehouse staff (4)"),
                  t("Koordinator armada (1)", "Fleet coordinator (1)"),
                  t("Kurir mitra (22)", "Partner couriers (22)"),
                ],
              },
              {
                r: "CMO",
                n: TEAM[2].name,
                nim: "1721626057",
                u: [
                  t("Akuisisi mitra (2)", "Partner acquisition (2)"),
                  t("Konten & komunitas (1)", "Content & community (1)"),
                  t("Layanan pelanggan (2)", "Customer service (2)"),
                ],
              },
              {
                r: "CHRO",
                n: TEAM[3].name,
                nim: "1721626076",
                u: [
                  t("SDM & umum (1)", "HR & general affairs (1)"),
                  t("Rekrutmen & pelatihan kurir (1)", "Courier recruitment & training (1)"),
                  t("K3 & kepatuhan operasional (1)", "OHS & operational compliance (1)"),
                ],
              },
              {
                r: "CFO",
                n: TEAM[4].name,
                nim: "1721626050",
                u: [
                  t("Akuntansi & pajak (1)", "Accounting & tax (1)"),
                  t("Penagihan & rekonsiliasi mitra (1)", "Partner billing & reconciliation (1)"),
                  t("Pengendalian biaya & anggaran (1)", "Cost & budget control (1)"),
                ],
              },
            ].map((d) => (
              <div key={d.r} className="rounded-2xl border border-border bg-card p-4">
                <p className="font-mono text-xs uppercase tracking-wider text-ring">{d.r}</p>
                <p className="font-bold">{d.n}</p>
                {d.nim ? (
                  <p className="mt-0.5 font-mono text-[11px] text-muted-foreground">NIM {d.nim}</p>
                ) : null}
                <ul className="mt-2 space-y-1 text-sm text-muted-foreground">{d.u.map((u) => (<li key={u}>└ {u}</li>))}</ul>
              </div>
            ))}
          </div>
        </div>
      </Block>

      <Block title={t("Kepemimpinan di setiap tingkat", "Leadership at every level")}>
        <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-soft">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="bg-navy text-primary-foreground"><tr>{[t("Tingkatan", "Level"), t("Di IceRoute", "At IceRoute"), t("Konseptual", "Conceptual"), t("Hubungan manusia", "Human"), t("Teknis", "Technical")].map((h) => (<th key={h} className="px-5 py-3">{h}</th>))}</tr></thead>
            <tbody>
              {[
                [t("Puncak", "Top"), t("CEO dan para C-level", "CEO and C-levels"), 5, 4, 2],
                [t("Menengah", "Middle"), t("Supervisor hub, koordinator armada", "Hub supervisor, fleet coordinator"), 3, 4, 3],
                [t("Lini pertama", "First-line"), t("Kepala regu gudang, kurir senior", "Warehouse team lead, senior couriers"), 2, 4, 5],
              ].map((r) => (
                <tr key={String(r[0])} className="border-t border-border">
                  <td className="px-5 py-3 font-bold text-navy">{r[0]}</td>
                  <td className="px-5 py-3 text-muted-foreground">{r[1]}</td>
                  {[r[2], r[3], r[4]].map((n, i) => (
                    <td key={i} className="px-5 py-3"><span className="flex gap-1" aria-label={`${n}/5`}>{[1, 2, 3, 4, 5].map((d) => (<span key={d} className={"size-2.5 rounded-full " + (d <= Number(n) ? "bg-navy" : "bg-border")} />))}</span></td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Block>

      <Block tone="soft" sim title={t("Studi kasus: membuka layanan sameday ke Depok", "Case study: launching same-day service to Depok")}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { k: "P", h: "Planning", d: t("Target 60 kiriman per hari dalam 3 bulan; anggaran Rp45 juta; survei 25 calon mitra.", "Target of 60 shipments a day in 3 months; Rp45 million budget; survey of 25 prospective partners.") },
            { k: "O", h: "Organizing", d: t("COO menunjuk koordinator rute, 4 kurir mitra baru, dan 1 titik transit di Margonda.", "The COO appoints a route coordinator, 4 new partner couriers and 1 transit point in Margonda.") },
            { k: "A", h: "Actuating", d: t("Pelatihan kurir 2 hari, insentif Rp3.000 per kiriman tepat waktu, rapat pagi 10 menit.", "2-day courier training, Rp3,000 incentive per on-time shipment, 10-minute morning briefings.") },
            { k: "C", h: "Controlling", d: t("Pantau ketepatan waktu dan suhu harian di dasbor; evaluasi mingguan, koreksi rute bila di bawah 97%.", "Monitor on-time rate and temperature daily on the dashboard; weekly reviews, reroute when below 97%.") },
          ].map((p) => (<Card key={p.k} className="p-5"><span className="text-4xl font-extrabold text-sky">{p.k}</span><h4 className="mt-1 font-bold text-navy">{p.h}</h4><p className="mt-2 text-sm text-muted-foreground">{p.d}</p></Card>))}
        </div>
      </Block>

      <Block sim title={t("Target dan capaian", "Targets and results")} desc={t("Kinerja November 2026 dibanding target.", "November 2026 performance against targets.")}>
        <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-soft">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-navy text-primary-foreground"><tr>{["KPI", "Target", t("Realisasi", "Actual"), t("Pencapaian", "Achievement")].map((h) => (<th key={h} className="px-5 py-3">{h}</th>))}</tr></thead>
            <tbody>
              {kpi.map((r) => (
                <tr key={r[0]} className="border-t border-border">
                  <td className="px-5 py-3 font-semibold">{r[0]}</td>
                  <td className="px-5 py-3 font-mono">{r[1]}</td>
                  <td className="px-5 py-3 font-mono font-bold text-navy">{r[2]}</td>
                  <td className="px-5 py-3"><div className="flex items-center gap-3"><div className="h-2 w-32 rounded-full bg-sky-soft"><div className={"h-2 rounded-full " + (r[3] >= 95 ? "bg-success" : "bg-cta")} style={{ width: `${r[3]}%` }} /></div><span className="font-mono text-xs">{r[3]}%</span></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">{t("Evaluasi: jumlah mitra dan margin masih di bawah target. Tindak lanjut: program referral dan negosiasi ulang harga ice gel pada Januari 2027.", "Evaluation: partner count and margin are still below target. Follow-up: a referral programme and renegotiating ice gel prices in January 2027.")}</p>
      </Block>
    </>
  );
}
