import { useState } from "react";

import { simulateElasticity } from "@/lib/elasticity";
import { useLang } from "@/lib/i18n";

import { Card, SimBadge } from "./ui";

const rp = (n: number) => "Rp" + Math.round(n).toLocaleString("id-ID");

export function DemandSupplyChart() {
  const { t } = useLang();
  return (
    <Card>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="font-bold">{t("Kurva permintaan–penawaran IceRoute Express", "IceRoute Express demand–supply curve")}</h4>
        <SimBadge />
      </div>
      <svg viewBox="0 0 480 330" className="mt-4 w-full" role="img" aria-label={t("Kurva permintaan dan penawaran dengan keseimbangan Rp14.000 dan 2.500 kiriman per bulan", "Demand and supply curves with equilibrium at Rp14,000 and 2,500 shipments per month")}>
        <line x1="50" y1="20" x2="50" y2="280" stroke="var(--foreground)" strokeWidth="1.5" />
        <line x1="50" y1="280" x2="465" y2="280" stroke="var(--foreground)" strokeWidth="1.5" />
        {[4, 9, 14, 19, 24].map((p) => (
          <g key={p}>
            <line x1="46" x2="465" y1={280 - (p / 26) * 260} y2={280 - (p / 26) * 260} stroke="var(--border)" />
            <text x="42" y={284 - (p / 26) * 260} textAnchor="end" fontSize="10" fill="var(--muted-foreground)">{p}</text>
          </g>
        ))}
        {[1000, 2500, 4000, 5500].map((q) => (
          <text key={q} x={50 + (q / 6000) * 410} y="296" textAnchor="middle" fontSize="10" fill="var(--muted-foreground)">{q.toLocaleString("id-ID")}</text>
        ))}
        <line x1="50" y1="40" x2="460" y2="280" stroke="var(--chart-1)" strokeWidth="3" />
        <line x1="50" y1="240" x2="391.7" y2="40" stroke="var(--chart-2)" strokeWidth="3" />
        <line x1="50" y1="140" x2="220.8" y2="140" stroke="var(--chart-3)" strokeDasharray="4 4" />
        <line x1="220.8" y1="140" x2="220.8" y2="280" stroke="var(--chart-3)" strokeDasharray="4 4" />
        <circle cx="220.8" cy="140" r="6" fill="var(--chart-3)" />
        <text x="232" y="136" fontSize="11" fontWeight="700" fill="var(--foreground)">E (Rp14.000 · 2.500)</text>
        <text x="420" y="246" fontSize="12" fontWeight="700" fill="var(--chart-1)">D</text>
        <text x="398" y="38" fontSize="12" fontWeight="700" fill="var(--chart-2)">S</text>
        <text x="258" y="322" textAnchor="middle" fontSize="11" fill="var(--muted-foreground)">{t("Jumlah kiriman per bulan (Q)", "Shipments per month (Q)")}</text>
        <text x="14" y="150" fontSize="11" fill="var(--muted-foreground)" transform="rotate(-90 14 150)" textAnchor="middle">{t("Tarif (Rp ribu)", "Rate (Rp thousand)")}</text>
      </svg>
      <p className="mt-2 text-sm text-muted-foreground">
        {t(
          "Permintaan Qd = 6.000 − 250P dan penawaran Qs = −1.000 + 250P (P dalam ribu rupiah). Keseimbangan tercapai pada tarif Rp14.000 dengan 2.500 kiriman per bulan. Di atas tarif itu kapasitas armada menganggur; di bawahnya pesanan melebihi kapasitas.",
          "Demand Qd = 6,000 − 250P and supply Qs = −1,000 + 250P (P in thousand rupiah). Equilibrium sits at Rp14,000 with 2,500 shipments a month. Above that rate fleet capacity idles; below it orders exceed capacity.",
        )}
      </p>
    </Card>
  );
}

export function ElasticitySimulator() {
  const { t } = useLang();
  const [pct, setPct] = useState(10);
  const [e, setE] = useState(-1.4);
  const r = simulateElasticity({ basePrice: 14000, baseQty: 2500, priceChangePct: pct, elasticity: e });
  const kind =
    Math.abs(e) > 1 ? t("Elastis", "Elastic") : Math.abs(e) === 1 ? t("Uniter", "Unit elastic") : t("Inelastis", "Inelastic");
  const sign = (n: number) => (n > 0 ? "+" : "") + n.toFixed(1).replace(".", ",") + "%";

  return (
    <Card>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="font-bold">{t("Simulasi elastisitas harga", "Price elasticity simulation")}</h4>
        <SimBadge />
      </div>
      <div className="mt-5 grid gap-5">
        <label className="grid gap-2 text-sm font-medium">
          <span className="flex justify-between">
            {t("Perubahan tarif", "Rate change")} <span className="font-mono font-bold text-navy">{sign(pct)}</span>
          </span>
          <input type="range" min={-30} max={30} step={1} value={pct} onChange={(ev) => setPct(Number(ev.target.value))} className="accent-[var(--navy)]" aria-label={t("Perubahan tarif", "Rate change")} />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          <span className="flex justify-between">
            {t("Elastisitas permintaan (Ed)", "Demand elasticity (Ed)")}
            <span className="font-mono font-bold text-navy">{e.toFixed(1).replace(".", ",")} · {kind}</span>
          </span>
          <input type="range" min={-2.4} max={-0.4} step={0.1} value={e} onChange={(ev) => setE(Number(ev.target.value))} className="accent-[var(--navy)]" aria-label={t("Elastisitas permintaan", "Demand elasticity")} />
        </label>
      </div>
      <dl className="mt-6 grid grid-cols-2 gap-3 text-sm">
        {[
          { k: t("Tarif baru", "New rate"), v: rp(r.price), tid: "sim-price" },
          { k: t("Kiriman / bulan", "Shipments / month"), v: `${Math.round(r.qty).toLocaleString("id-ID")} (${sign(r.qtyChangePct)})`, tid: "sim-qty" },
          { k: t("Pendapatan / bulan", "Revenue / month"), v: rp(r.revenue), tid: "sim-rev" },
          { k: t("Perubahan pendapatan", "Revenue change"), v: sign(r.revenueChangePct), tid: "sim-rev-pct" },
        ].map((x) => (
          <div key={x.k} className="rounded-xl bg-sky-soft p-3">
            <dt className="text-xs text-muted-foreground">{x.k}</dt>
            <dd data-testid={x.tid} className="mt-1 font-bold text-navy">{x.v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-sm text-muted-foreground">
        {t(
          "Dasar: tarif Rp14.000 dan 2.500 kiriman per bulan. UMKM peka harga (Ed sekitar −1,4), sehingga menaikkan tarif justru menurunkan pendapatan; pelanggan horeka kurang peka (Ed sekitar −0,8).",
          "Baseline: Rp14,000 rate and 2,500 shipments a month. MSMEs are price-sensitive (Ed around −1.4), so raising rates lowers revenue; horeca customers are less sensitive (Ed around −0.8).",
        )}
      </p>
    </Card>
  );
}
