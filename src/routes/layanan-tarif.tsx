import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { useEffect, useState } from "react";

import storageImg from "@/assets/cold-storage.jpg";
import { ContactForm, formField } from "@/components/site/ContactForm";
import { DemandSupplyChart, ElasticitySimulator } from "@/components/site/MicroTools";
import { useServices } from "@/components/site/services";
import { AnchorHeading, Block, btnGhost, btnPrimary, Card, Placeholder, SimBadge, Source, Testimonial } from "@/components/site/ui";
import { useLang } from "@/lib/i18n";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/layanan-tarif")({
  head: () =>
    pageHead("Layanan & Tarif", "Katalog layanan IceRoute: Express, Storage, Packing, dan Max, lengkap dengan tabel tarif dan analisis pasar."),
  component: Page,
});

function Page() {
  const { t } = useLang();
  const services = useServices();

  const rates = [
    ["IceRoute Express", t("Sameday 0–10 km, s.d. 3 kg", "Same-day 0–10 km, up to 3 kg"), "Rp14.000", t("per kiriman", "per shipment")],
    ["IceRoute Express", t("Tambahan jarak di atas 10 km", "Extra distance beyond 10 km"), "Rp2.000", t("per km", "per km")],
    ["IceRoute Express", t("Tambahan berat di atas 3 kg", "Extra weight above 3 kg"), "Rp2.500", t("per kg", "per kg")],
    ["IceRoute Storage", t("Rak beku (−18°C), ±60 kg", "Frozen shelf (−18°C), ±60 kg"), "Rp350.000", t("per rak / bulan", "per shelf / month")],
    ["IceRoute Storage", t("Palet beku, ±600 kg", "Frozen pallet, ±600 kg"), "Rp1.450.000", t("per palet / bulan", "per pallet / month")],
    ["IceRoute Storage", t("Rak dingin (2–8°C)", "Chilled shelf (2–8°C)"), "Rp300.000", t("per rak / bulan", "per shelf / month")],
    ["IceRoute Packing", t("Ambil, kemas, serah kurir", "Pick, pack, hand over"), "Rp3.500", t("per pesanan", "per order")],
    ["IceRoute Packing", t("Kemasan insulasi + ice gel", "Insulated pack + ice gel"), "Rp4.000", t("per paket", "per parcel")],
    ["IceRoute Max", "Jakarta – Bandung", "Rp6.500", t("per kg (min. 10 kg)", "per kg (min. 10 kg)")],
    ["IceRoute Max", "Jakarta – Semarang", "Rp9.800", t("per kg (min. 10 kg)", "per kg (min. 10 kg)")],
  ];

  const sevenP = [
    { p: "Product", d: t("Empat layanan rantai dingin dengan pelacakan suhu dan garansi.", "Four cold chain services with temperature tracking and a guarantee.") },
    { p: "Price", d: t("Bayar sesuai pakai; tarif penetrasi untuk UMKM, diskon volume di atas 100 kiriman.", "Pay as you use; penetration pricing for MSMEs, volume discount above 100 shipments.") },
    { p: "Place", d: t("Hub Cakung, jemput ke lokasi, pemesanan lewat web dan WhatsApp.", "Cakung hub, doorstep pickup, booking via web and WhatsApp.") },
    { p: "Promotion", d: t("Konten edukasi di Instagram/TikTok, komunitas UMKM, program referral Rp50.000.", "Educational Instagram/TikTok content, MSME communities, Rp50,000 referral programme.") },
    { p: "People", d: t("Kurir bersertifikat penanganan pangan beku dan admin yang responsif.", "Couriers certified in frozen food handling and responsive support staff.") },
    { p: "Process", d: t("SOP jemput–simpan–antar dengan pemindaian di setiap titik serah.", "Pickup–store–deliver SOPs with scanning at every handover point.") },
    { p: "Physical Evidence", d: t("Armada berlogo, boks bersegel, label suhu, dan grafik suhu di halaman lacak.", "Branded fleet, sealed boxes, temperature labels and the tracking-page temperature chart.") },
  ];

  const [selectedService, setSelectedService] = useState("IceRoute Express");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const layananParam = params.get("layanan");
    if (layananParam) {
      setSelectedService(layananParam);
      const timer = window.setTimeout(() => {
        document.getElementById("form-kontak")?.scrollIntoView({ behavior: "smooth" });
      }, 150);
      return () => window.clearTimeout(timer);
    }
  }, []);

  const handleSelectService = (serviceName: string) => {
    setSelectedService(serviceName);
    document.getElementById("form-kontak")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <section className="relative isolate overflow-hidden text-primary-foreground">
        <img src={storageImg} alt="" fetchPriority="high" width={1472} height={1104} className="hero-zoom absolute inset-0 -z-20 size-full object-cover" />
        <div className="bg-hero-overlay absolute inset-0 -z-10" />
        <div className="hero-in container-x py-16 sm:py-24">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky">{t("Layanan & Tarif", "Services & Rates")}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold sm:text-5xl">{t("Tarif jelas untuk setiap tahap usaha", "Clear rates for every stage of your business")}</h1>
          <p className="mt-4 max-w-2xl text-lg text-primary-foreground/85">{t("Tanpa biaya tersembunyi, tanpa minimum bulanan. Pilih layanan yang Anda butuhkan hari ini.", "No hidden fees, no monthly minimum. Pick the service you need today.")}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#tabel-tarif" className={btnPrimary}>{t("Lihat Tabel Tarif", "See Rate Table")}</a>
            <Link to="/pesan" className={btnGhost}>{t("Pesan Sekarang", "Order Now")}</Link>
          </div>
        </div>
      </section>

      <Block eyebrow={t("Katalog", "Catalogue")} title={t("Layanan kami", "Our services")}>
        <div className="grid gap-5 md:grid-cols-2">
          {services.map((s) => (
            <Card key={s.name} className="flex flex-col justify-between transition hover:border-sky hover:shadow-md">
              <div>
                <div className="flex items-start gap-4">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-navy text-sky"><s.Icon className="size-6" /></span>
                  <div className="min-w-0">
                    <h4 className="text-xl font-bold">{s.name}</h4>
                    <div className="mt-1 flex flex-wrap items-center gap-2"><p className="price-pop text-sm font-bold text-ring">{s.price}</p><SimBadge /></div>
                  </div>
                </div>
                <p className="mt-4 text-sm text-muted-foreground">{s.desc}</p>
                <ul className="mt-4 space-y-2 text-sm">
                  {s.points.map((p) => (<li key={p} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-success" />{p}</li>))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => handleSelectService(s.name)}
                className="mt-5 w-fit border-t border-border/60 pt-3 text-left text-xs font-semibold text-navy hover:text-ring"
              >
                {t("Minta penawaran layanan ini →", "Request quote for this service →")}
              </button>
            </Card>
          ))}
        </div>
      </Block>

      <Block id="tabel-tarif" tone="soft" sim eyebrow={t("Berlaku Desember 2026", "Valid December 2026")} title={t("Tabel tarif", "Rate table")} desc={t("Tarif belum termasuk PPN. Diskon 8% untuk lebih dari 100 kiriman per bulan.", "Rates exclude VAT. 8% discount above 100 shipments per month.")}>
        <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-soft">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-navy text-primary-foreground">
              <tr>{[t("Layanan", "Service"), t("Rincian", "Detail"), t("Tarif", "Rate"), t("Satuan", "Unit")].map((h) => (<th key={h} className="px-5 py-3 font-semibold">{h}</th>))}</tr>
            </thead>
            <tbody>
              {rates.map((r, i) => (
                <tr key={i} className="border-t border-border">
                  <td className="px-5 py-3 font-semibold">{r[0]}</td>
                  <td className="px-5 py-3 text-muted-foreground">{r[1]}</td>
                  <td className="px-5 py-3 font-mono font-bold text-navy"><span className="price-pop">{r[2]}</span></td>
                  <td className="px-5 py-3 text-muted-foreground">{r[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Block>

      <AnchorHeading k="mikro" desc={t("Bagaimana kami menetapkan tarif: dari perilaku permintaan, struktur pasar, hingga hitungan biaya dan manfaat.", "How we set our rates: from demand behaviour and market structure to costs and benefits.")} />

      <Block title={t("Simulasi tarif dan volume kiriman", "Rate and volume simulator")} desc={t("Geser slider untuk melihat dampak perubahan tarif terhadap jumlah kiriman dan pendapatan.", "Move the sliders to see how a rate change affects shipments and revenue.")}>
        <div className="grid gap-5 lg:grid-cols-2">
          <DemandSupplyChart />
          <ElasticitySimulator />
        </div>
      </Block>

      <Block tone="soft" title={t("Posisi kami di pasar", "Where we sit in the market")} desc={t("Logistik rantai dingin untuk UMKM di Jabodetabek bersifat persaingan monopolistik yang condong ke oligopoli di segmen korporasi.", "Cold chain logistics for MSMEs in Greater Jakarta is monopolistically competitive, leaning toward oligopoly in the corporate segment.")}>
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { h: t("Banyak penjual, layanan berbeda", "Many sellers, differentiated service"), d: t("Kurir instan, ekspedisi umum, dan penyedia cold chain bersaing lewat diferensiasi: suhu, kecepatan, dan kepercayaan.", "Instant couriers, general expedition and cold chain providers compete through differentiation: temperature, speed and trust.") },
            { h: t("Hambatan masuk menengah", "Moderate entry barriers"), d: t("Butuh investasi armada berpendingin, cold storage, dan izin; tetapi sewa aset menurunkan hambatan bagi pendatang baru.", "Reefer fleets, cold storage and permits need capital; asset leasing lowers the barrier for newcomers.") },
            { h: t("Kekuatan harga terbatas", "Limited pricing power"), d: t("Kami penerima harga di pengiriman dasar, namun punya ruang harga pada layanan bernilai tambah seperti garansi suhu dan packing.", "We are price takers on basic delivery but have pricing room on value-added services such as the temperature guarantee and packing.") },
          ].map((c) => (<Card key={c.h}><h4 className="font-bold">{c.h}</h4><p className="mt-2 text-sm text-muted-foreground">{c.d}</p></Card>))}
        </div>
      </Block>

      <Block sim title={t("Ke mana tarif Anda pergi", "Where your rate goes")} desc={t("Per kiriman IceRoute Express pada volume 2.500 kiriman per bulan.", "Per IceRoute Express shipment at 2,500 shipments a month.")}>
        <div className="grid gap-5 lg:grid-cols-3">
          <Card>
            <h4 className="font-bold">{t("Biaya per kiriman", "Cost per shipment")}</h4>
            <ul className="mt-3 space-y-2 text-sm">
              {[[t("Kurir & BBM (variabel)", "Courier & fuel (variable)"), "Rp6.800"], [t("Ice gel & kemasan (variabel)", "Ice gel & packaging (variable)"), "Rp1.300"], [t("Sewa hub, listrik, gaji (tetap)", "Hub rent, electricity, salaries (fixed)"), "Rp3.900"], [t("Total biaya rata-rata", "Average total cost"), "Rp12.000"]].map((r) => (
                <li key={r[0]} className="flex justify-between gap-3 border-b border-border pb-2 last:border-0 last:font-bold"><span>{r[0]}</span><span className="font-mono">{r[1]}</span></li>
              ))}
            </ul>
          </Card>
          <Card>
            <h4 className="font-bold">{t("Manfaat bagi IceRoute", "Benefit to IceRoute")}</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>• {t("Margin Rp2.000 per kiriman (14,3%)", "Rp2,000 margin per shipment (14.3%)")}</li>
              <li>• {t("Titik impas di 1.650 kiriman per bulan", "Break-even at 1,650 shipments a month")}</li>
              <li>• {t("Biaya marginal Rp8.100 — tambahan volume makin menguntungkan", "Marginal cost of Rp8,100 — extra volume is increasingly profitable")}</li>
            </ul>
          </Card>
          <Card>
            <h4 className="font-bold">{t("Manfaat bagi pelanggan", "Benefit to customers")}</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>• {t("Produk rusak turun dari 6,5% menjadi 0,8%", "Spoilage down from 6.5% to 0.8%")}</li>
              <li>• {t("Hemat ±Rp17.000 per kiriman dibanding menanggung retur", "Saves ±Rp17,000 per shipment versus absorbing returns")}</li>
              <li>• {t("Rasio manfaat/biaya ±2,2 kali", "Benefit/cost ratio of ±2.2x")}</li>
            </ul>
          </Card>
        </div>
        <p className="mt-5 text-sm text-muted-foreground">
          {t(
            "Pertumbuhan industri frozen food nasional: diestimasi mencapai US$ 2,78 miliar (Kementerian UMKM, April 2026), dengan permintaan yang meningkat hingga 35% dalam dua tahun terakhir menurut Asosiasi Produsen Makanan Beku Indonesia (APMBI).",
            "National frozen food industry growth: estimated at US$ 2.78 billion (Ministry of MSMEs, April 2026), with demand rising up to 35% over the past two years according to the Indonesian Frozen Food Producers Association (APMBI)."
          )}
        </p>
        <Source>{t("tarif listrik golongan B-2/TR Rp1.444,70 per kWh dipakai dalam hitungan biaya tetap — Kementerian ESDM/PLN, Triwulan IV 2026", "the B-2/TR electricity tariff of Rp1,444.70 per kWh is used in the fixed-cost estimate — Ministry of Energy/PLN, Q4 2026")}</Source>
      </Block>

      <AnchorHeading k="pemasaran" desc={t("Cara kami mengenal pelanggan, memilih pasar, dan menyampaikan nilai layanan.", "How we understand customers, choose our market and deliver our value.")} />

      <Block title={t("Cara kami melayani Anda", "How we serve you")}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {sevenP.map((x, i) => (
            <Card key={x.p} className="p-5">
              <p className="font-mono text-xs text-ring">0{i + 1}</p>
              <h4 className="mt-1 text-lg font-bold text-navy">{x.p}</h4>
              <p className="mt-2 text-sm text-muted-foreground">{x.d}</p>
            </Card>
          ))}
        </div>
      </Block>

      <Block tone="soft" title={t("Untuk siapa IceRoute", "Who IceRoute is for")}>
        <div className="grid gap-5 md:grid-cols-3">
          <Card>
            <h4 className="text-lg font-bold text-navy">{t("Segmentasi", "Segmentation")}</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li><b className="text-foreground">{t("Geografis", "Geographic")}:</b> {t("Jabodetabek, padat permukiman.", "Greater Jakarta, dense residential areas.")}</li>
              <li><b className="text-foreground">{t("Demografis", "Demographic")}:</b> {t("usaha mikro–kecil, omzet Rp10–300 juta per bulan.", "micro–small businesses, Rp10–300 million monthly revenue.")}</li>
              <li><b className="text-foreground">{t("Perilaku", "Behavioural")}:</b> {t("frekuensi kirim harian vs mingguan; penjual online vs pemasok toko.", "daily vs weekly shipping; online sellers vs shop suppliers.")}</li>
            </ul>
          </Card>
          <Card>
            <h4 className="text-lg font-bold text-navy">Targeting</h4>
            <p className="mt-3 text-sm text-muted-foreground">{t("Fokus utama: produsen dan reseller frozen food rumahan yang mengirim 5–50 paket per hari. Sasaran kedua: katering sehat dan toko daging/ikan. Strategi terkonsentrasi agar layanan benar-benar pas.", "Primary focus: home-based frozen food producers and resellers shipping 5–50 parcels a day. Secondary: healthy caterers and meat/fish shops. A concentrated strategy so the service truly fits.")}</p>
          </Card>
          <Card>
            <h4 className="text-lg font-bold text-navy">Positioning</h4>
            <p className="mt-3 text-sm text-muted-foreground">{t("“Rantai dingin kelas korporasi dengan harga UMKM.” Lebih terjaga daripada kurir instan biasa, lebih terjangkau dan fleksibel daripada penyedia cold chain besar.", "“Corporate-grade cold chain at MSME prices.” Better protected than ordinary instant couriers, more affordable and flexible than large cold chain providers.")}</p>
          </Card>
        </div>
      </Block>

      <Block sim title={t("Apa yang penting bagi pelanggan", "What matters to our customers")} desc={t("Hasil survei 38 mitra pilot, Oktober 2026.", "Survey of 38 pilot partners, October 2026.")}>
        <div className="grid gap-5 lg:grid-cols-2">
          <Card>
            <h4 className="font-bold">{t("Faktor utama memilih jasa kirim", "Top factors when choosing a courier")}</h4>
            <ul className="mt-4 space-y-3 text-sm">
              {[[t("Barang tiba tetap beku", "Goods arrive still frozen"), 87], [t("Harga", "Price"), 74], [t("Kecepatan jemput", "Pickup speed"), 61], [t("Bisa dilacak", "Trackable"), 53], [t("Rekomendasi sesama penjual", "Fellow seller recommendation"), 42]].map((r) => (
                <li key={String(r[0])}>
                  <div className="flex justify-between"><span>{r[0]}</span><span className="font-mono font-bold">{r[1]}%</span></div>
                  <div className="mt-1 h-2 rounded-full bg-sky-soft"><div className="h-2 rounded-full bg-navy" style={{ width: `${r[1]}%` }} /></div>
                </li>
              ))}
            </ul>
          </Card>
          <Card>
            <h4 className="font-bold">{t("Proses keputusan pelanggan", "Customer decision journey")}</h4>
            <ol className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li><b className="text-foreground">1. {t("Pengenalan masalah", "Problem recognition")}</b> — {t("komplain barang lembek atau freezer penuh.", "complaints about thawed goods or a full freezer.")}</li>
              <li><b className="text-foreground">2. {t("Pencarian informasi", "Information search")}</b> — {t("grup WhatsApp penjual, Instagram, Google.", "seller WhatsApp groups, Instagram, Google.")}</li>
              <li><b className="text-foreground">3. {t("Evaluasi alternatif", "Evaluating alternatives")}</b> — {t("membandingkan tarif dan bukti suhu.", "comparing rates and temperature proof.")}</li>
              <li><b className="text-foreground">4. {t("Pembelian", "Purchase")}</b> — {t("mencoba 3–5 kiriman pertama.", "trying the first 3–5 shipments.")}</li>
              <li><b className="text-foreground">5. {t("Pascapembelian", "Post-purchase")}</b> — {t("72% mitra pilot memesan ulang dalam 14 hari.", "72% of pilot partners reorder within 14 days.")}</li>
            </ol>
          </Card>
        </div>
      </Block>

      <Block tone="soft" sim title={t("Testimoni", "Testimonials")}>
        <div className="grid gap-5 md:grid-cols-3">
          <Testimonial quote={t("Tarifnya gampang dihitung, jadi saya bisa langsung masukkan ke harga jual.", "The rates are easy to calculate, so I can build them straight into my selling price.")} name="Rina Kartika" role={t("Pemilik Nugget Bunda Rina, Bekasi", "Owner, Nugget Bunda Rina, Bekasi")} />
          <Testimonial quote={t("Layanan Packing-nya bikin saya bisa libur hari Minggu. Pesanan tetap jalan.", "The Packing service lets me take Sundays off. Orders still go out.")} name="Agus Setiawan" role={t("Penjual seafood beku online, Jakarta Utara", "Online frozen seafood seller, North Jakarta")} />
          <Testimonial quote={t("Kirim ke Bandung 15 kg tanpa perlu sewa mobil sendiri. Hemat sekali.", "Shipping 15 kg to Bandung without renting my own car. A real saving.")} name="Dewi Anggraini" role={t("Produsen pempek, Jakarta Timur", "Pempek producer, East Jakarta")} />
        </div>
      </Block>

      <Block
        id="form-kontak"
        title={t("Minta penawaran", "Request a quote")}
        desc={t(
          "Isi form ini, tim kami membalas dalam satu hari kerja.",
          "Fill in this form and our team replies within one business day.",
        )}
      >
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <Card>
            <ContactForm
              subject={`Permintaan penawaran — ${selectedService}`}
              extra={
                <>
                  <input type="hidden" name="layanan" value={selectedService} />
                  <label className="grid gap-1.5 text-sm font-medium">
                    {t("Layanan yang diminati", "Service of interest")}
                    <select
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className={formField}
                    >
                      {services.map((s) => (
                        <option key={s.name} value={s.name}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </label>
                </>
              }
            />
          </Card>
          <Card className="bg-navy text-primary-foreground">
            <h4 className="text-lg font-bold">
              {t("Butuh jawaban cepat?", "Need a quick answer?")}
            </h4>
            <p className="mt-2 text-sm text-primary-foreground/80">
              {t(
                "Lihat semua cara menghubungi kami, termasuk alamat hub dan peta.",
                "See every way to reach us, including the hub address and map.",
              )}
            </p>
            <Link to="/hubungi-kami" className={btnPrimary + " mt-5"}>
              {t("Hubungi Kami", "Contact Us")}
            </Link>
          </Card>
        </div>
      </Block>
    </>
  );
}