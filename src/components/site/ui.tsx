import { useEffect, useRef, type ReactNode } from "react";

import { ANALYSIS, type AnalysisKey } from "@/lib/site";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import { CountUp, Reveal } from "./Motion";

/** Small visible label required next to every fictional number, chart or card. */
export function SimBadge({ className }: { className?: string | undefined }) {
  const { t } = useLang();
  return (
    <span
      className={cn(
        "sim-badge inline-flex items-center gap-1 rounded-full border border-cta/50 bg-cta/15 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-cta-foreground",
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-cta" />
      {t("Data Simulasi", "Simulated Data")}
    </span>
  );
}

/** One piece of data inside a simulated section: a card, a table row, a list item or a boxed figure. */
const SIM_UNIT = '.card-lift, tbody tr, li, dl > div, [class*="rounded-"]';

/**
 * Floating "Data Simulasi" label that follows the cursor while it is over one piece of data in a `sim-host`
 * section, so the label belongs to the hovered item and not to the whole section. Mounted once in the root.
 */
export function SimHoverLabel() {
  const { t } = useLang();
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover)").matches) return;
    const hide = () => {
      el.dataset["show"] = "false";
    };
    const onMove = (e: PointerEvent) => {
      const target = e.pointerType === "mouse" && e.target instanceof Element ? e.target : null;
      const host = target?.closest(".sim-host");
      const unit = target?.closest<HTMLElement>(SIM_UNIT);
      // Items that carry their own label reveal it themselves; a box that only wraps a table or cards is not one item.
      if (!host || !unit || unit === host || !host.contains(unit) || unit.matches(".sim-badge") || unit.querySelector(".sim-badge, table, .card-lift") || unit.closest(".card-lift")?.querySelector(".sim-badge")) {
        hide();
        return;
      }
      const flip = e.clientX > window.innerWidth - 170;
      el.style.left = `${e.clientX + (flip ? -14 : 14)}px`;
      el.style.top = `${e.clientY + 18}px`;
      el.style.translate = flip ? "-100% 0" : "0 0";
      el.dataset["show"] = "true";
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("scroll", hide, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("scroll", hide);
      document.documentElement.removeEventListener("pointerleave", hide);
    };
  }, []);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-show="false"
      data-testid="sim-hover-label"
      className="pointer-events-none fixed left-0 top-0 z-50 inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-cta px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-cta-foreground opacity-0 shadow-soft transition-opacity duration-200 data-[show=true]:opacity-100"
    >
      <span className="size-1.5 rounded-full bg-cta-foreground/70" />
      {t("Data Simulasi", "Simulated Data")}
    </span>
  );
}

/** Source line required under every real-world figure: "Sumber: [lembaga], [periode]". */
export function Source({ children, className }: { children: ReactNode; className?: string | undefined }) {
  const { t } = useLang();
  return (
    <p className={cn("mt-2 text-xs text-muted-foreground", className)}>
      <span className="font-semibold text-foreground/80">{t("Sumber", "Source")}:</span> {children}
    </p>
  );
}

export function Placeholder({ className }: { className?: string | undefined }) {
  return (
    <span className={cn("rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-muted-foreground", className)}>
      [ISI ANGKA AKTUAL + SUMBER]
    </span>
  );
}

export function PageHero({
  eyebrow,
  title,
  desc,
  image,
  children,
}: {
  eyebrow: string;
  title: string;
  desc: string;
  image?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-gradient text-primary-foreground">
      {image ? (
        <>
          <img
            src={image}
            alt=""
            fetchPriority="high"
            width={1472}
            height={1104}
            className="hero-zoom absolute inset-0 -z-20 size-full object-cover"
          />
          <div className="bg-hero-overlay absolute inset-0 -z-10" />
        </>
      ) : null}
      <div className="hero-in container-x py-16 sm:py-20">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-extrabold sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-base text-primary-foreground/85 sm:text-lg">{desc}</p>
        {children ? <div className="mt-7 flex flex-wrap gap-3">{children}</div> : null}
      </div>
    </section>
  );
}

/** Heading band for one of the 11 analysis anchors. Label and id come from ANALYSIS. */
export function AnchorHeading({ k, desc }: { k: AnalysisKey; desc: string }) {
  const { t } = useLang();
  const a = ANALYSIS[k];
  return (
    <section id={a.anchor} className="border-y border-border bg-sky-soft">
      <Reveal className="container-x flex flex-col gap-3 py-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="block h-1 w-12 rounded-full bg-sky" />
          <h2 className="mt-4 text-3xl font-extrabold text-navy sm:text-4xl">{t(a.id, a.en)}</h2>
        </div>
        <p className="max-w-xl text-sm text-muted-foreground sm:text-right">{desc}</p>
      </Reveal>
    </section>
  );
}

export function Block({
  eyebrow,
  title,
  desc,
  children,
  tone = "plain",
  sim,
  id,
}: {
  eyebrow?: string;
  title: string;
  desc?: string;
  children: ReactNode;
  tone?: "plain" | "soft" | "dark";
  sim?: boolean;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "py-14 sm:py-16",
        sim && "sim-host",
        tone === "soft" && "bg-ice",
        tone === "dark" && "bg-navy-gradient text-primary-foreground",
      )}
    >
      <div className="container-x">
        <Reveal className="mb-8 max-w-3xl">
          {eyebrow ? (
            <p className={cn("font-mono text-xs uppercase tracking-[0.2em]", tone === "dark" ? "text-sky" : "text-ring")}>
              {eyebrow}
            </p>
          ) : null}
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <h3 className="text-2xl font-bold sm:text-3xl">{title}</h3>
            {sim ? <SimBadge className={tone === "dark" ? "text-primary-foreground" : undefined} /> : null}
          </div>
          {desc ? (
            <p className={cn("mt-3 text-base", tone === "dark" ? "text-primary-foreground/80" : "text-muted-foreground")}>
              {desc}
            </p>
          ) : null}
        </Reveal>
        <Reveal stagger>{children}</Reveal>
      </div>
    </section>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string | undefined }) {
  return (
    <div className={cn("card-lift rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-soft", className)}>
      {children}
    </div>
  );
}

export function Stat({ value, label, sim = true }: { value: string; label: string; sim?: boolean }) {
  return (
    <Card className="p-5">
      <p className="price-pop text-3xl font-extrabold text-navy"><CountUp value={value} /></p>
      <p className="mt-1 text-sm text-muted-foreground">{label}</p>
      {sim ? <SimBadge className="mt-3" /> : null}
    </Card>
  );
}

export function Timeline({ items }: { items: { title: string; desc: string; tag?: string }[] }) {
  return (
    <ol className="relative ml-3 border-l-2 border-sky/60">
      {items.map((it, i) => (
        <li key={it.title} className="group relative pb-7 pl-8 last:pb-0">
          <span className="absolute -left-[15px] top-0 flex size-7 items-center justify-center rounded-full bg-navy text-xs font-bold text-primary-foreground transition duration-300 group-hover:scale-125 group-hover:bg-ring">
            {i + 1}
          </span>
          {it.tag ? <p className="font-mono text-xs uppercase tracking-wider text-ring">{it.tag}</p> : null}
          <p className="font-semibold">{it.title}</p>
          <p className="mt-1 text-sm text-muted-foreground">{it.desc}</p>
        </li>
      ))}
    </ol>
  );
}

export function Testimonial({ quote, name, role }: { quote: string; name: string; role: string }) {
  return (
    <Card className="flex h-full flex-col">
      <SimBadge className="self-start" />
      <p className="mt-4 flex-1 text-[15px] leading-relaxed">“{quote}”</p>
      <div className="mt-5 flex items-center gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-sky-soft text-sm font-bold text-navy">
          {name
            .split(" ")
            .slice(0, 2)
            .map((w) => w.charAt(0))
            .join("")}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{name}</p>
          <p className="truncate text-xs text-muted-foreground">{role}</p>
        </div>
      </div>
    </Card>
  );
}

export const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-cta px-6 py-3 text-sm font-bold text-cta-foreground shadow-soft btn-press hover:brightness-105";
export const btnGhost =
  "inline-flex items-center justify-center gap-2 rounded-full border border-primary-foreground/40 bg-primary-foreground/10 px-6 py-3 text-sm font-semibold text-primary-foreground backdrop-blur-sm btn-press hover:bg-primary-foreground/20";
export const btnNavy =
  "inline-flex items-center justify-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-primary-foreground btn-press hover:bg-navy/90";
