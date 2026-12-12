import { Link } from "@tanstack/react-router";
import { Clock, Mail, Menu, Phone, Snowflake, X } from "lucide-react";
import { useState } from "react";

import { COMPANY, NAV } from "@/lib/site";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import icerouteLogo from "@/assets/logo-notext.png";
import { ThemeToggle } from "@/components/site/ThemeToggle";

export function Logo({ light }: { light?: boolean }) {
  return (
    <Link to="/" className="flex shrink-0 items-center gap-2" aria-label={COMPANY.brand}>
      <img
        src={icerouteLogo}
        alt={COMPANY.brand}
        className="h-9 w-auto object-contain"
      />
      <span className={cn("text-xl font-extrabold tracking-tight", light ? "text-primary-foreground" : "text-navy")}>
        Ice<span className="text-ring">Route</span>
      </span>
    </Link>
  );
}

function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <div className="flex items-center rounded-full border border-primary-foreground/30 p-0.5 text-xs font-semibold" role="group" aria-label="Bahasa / Language">
      {(["id", "en"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={cn(
            "rounded-full px-2.5 py-1 uppercase transition",
            lang === l ? "bg-sky text-navy-deep" : "text-primary-foreground/80 hover:text-primary-foreground",
          )}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

export function Navbar() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-navy-deep text-primary-foreground">
        <div className="container-x flex h-9 items-center justify-between gap-4 text-xs">
          <div className="flex min-w-0 items-center gap-5">
            <span className="flex items-center gap-1.5"><Phone className="size-3.5 text-sky" />{COMPANY.phone}</span>
            <span className="hidden items-center gap-1.5 sm:flex"><Mail className="size-3.5 text-sky" />{COMPANY.email}</span>
            <span className="hidden items-center gap-1.5 md:flex">
              <Clock className="size-3.5 text-sky" />
              {t("Senin–Sabtu 07.00–21.00 WIB", "Mon–Sat 07:00–21:00 WIB")}
            </span>
          </div>
          <div className="flex items-center gap-2">
  <LangSwitch />
</div>
        </div>
      </div>

      <div className="border-b border-border bg-background/95 backdrop-blur-md">
        <div className="container-x flex h-16 items-center justify-between gap-3">
          <Logo />
          <nav className="hidden items-center xl:flex" aria-label={t("Menu utama", "Main menu")}>
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: true }}
                className="whitespace-nowrap rounded-md px-2 py-2 text-[13px] font-semibold text-foreground/75 nav-link transition hover:text-navy"
                activeProps={{ className: "text-navy is-active" }}
              >
                {t(n.id, n.en)}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link
              to="/hubungi-kami"
              className="whitespace-nowrap rounded-full bg-cta px-5 py-2.5 text-sm font-bold text-cta-foreground shadow-soft btn-press hover:brightness-105"
            >
              {t("Hubungi Kami", "Contact Us")}
            </Link>
            <button
              type="button"
              className="flex size-10 items-center justify-center rounded-lg border border-border transition active:scale-90 xl:hidden"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-label={t("Buka menu", "Open menu")}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
        {open ? (
          <nav className="container-x grid gap-1 border-t border-border py-3 sm:grid-cols-2 xl:hidden">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: true }}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-foreground/80 hover:bg-sky-soft"
                activeProps={{ className: "bg-sky-soft text-navy" }}
              >
                {t(n.id, n.en)}
              </Link>
            ))}
          </nav>
        ) : null}
      </div>
    </header>
  );
}
