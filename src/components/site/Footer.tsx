import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from "lucide-react";

import { ANALYSIS_LIST, COMPANY, NAV } from "@/lib/site";
import { useLang } from "@/lib/i18n";

import { Logo } from "./Navbar";
import { SimBadge } from "./ui";

export function Footer({ signedIn = false }: { signedIn?: boolean }) {
  const { t } = useLang();
  const socials = [
    { Icon: Instagram, label: "Instagram", href: "https://instagram.com/" },
    { Icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/" },
    { Icon: Facebook, label: "Facebook", href: "https://facebook.com/" },
    { Icon: Youtube, label: "YouTube", href: "https://youtube.com/" },
  ];

  return (
    <footer className="bg-navy-deep text-primary-foreground">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.3fr_0.9fr_1.4fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm text-primary-foreground/75">
            {t(
              "Logistik rantai dingin yang terjangkau untuk UMKM makanan beku dan segar di Jabodetabek.",
              "Affordable cold chain logistics for frozen and fresh food MSMEs across Greater Jakarta.",
            )}
          </p>
          <ul className="mt-5 space-y-2.5 text-sm text-primary-foreground/85">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-sky" />
              <span>
                {COMPANY.legalName}
                <br />
                {COMPANY.addressLines[0]}
                <br />
                {COMPANY.addressLines[1]}
              </span>
            </li>
            <li className="flex gap-2.5"><Phone className="mt-0.5 size-4 shrink-0 text-sky" />{COMPANY.phone} · WA {COMPANY.whatsapp}</li>
            <li className="flex gap-2.5"><Mail className="mt-0.5 size-4 shrink-0 text-sky" />{COMPANY.email}</li>
          </ul>
          <div className="mt-5 flex gap-2">
            {socials.map(({ Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex size-9 items-center justify-center rounded-full bg-primary-foreground/10 transition hover:bg-sky hover:text-navy-deep"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-sky">{t("Halaman", "Pages")}</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="text-primary-foreground/80 hover:text-primary-foreground hover:underline">
                  {t(n.id, n.en)}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/pesan" className="text-primary-foreground/80 hover:text-primary-foreground hover:underline">
                {t("Buat Pesanan", "Place an Order")}
              </Link>
            </li>
            <li>
              <Link to="/hubungi-kami" className="text-primary-foreground/80 hover:text-primary-foreground hover:underline">
                {t("Hubungi Kami", "Contact Us")}
              </Link>
            </li>
            <li>
              <Link to={signedIn ? "/admin" : "/auth"} className="text-primary-foreground/80 hover:text-primary-foreground hover:underline">
                {signedIn ? t("Panel Admin", "Admin Panel") : t("Login Admin", "Admin Login")}
              </Link>
            </li>
          </ul>
        </div>

        <nav aria-label={t("Jelajahi IceRoute", "Explore IceRoute")}>
          <h2 className="text-sm font-bold uppercase tracking-wider text-sky">
            {t("Jelajahi IceRoute", "Explore IceRoute")}
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {ANALYSIS_LIST.map((a) => (
              <li key={a.anchor}>
                <Link
                  to={a.to}
                  hash={a.anchor}
                  className="text-primary-foreground/85 underline decoration-primary-foreground/25 underline-offset-4 hover:text-primary-foreground hover:decoration-sky"
                >
                  {t(a.id, a.en)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sim-host">
          <h2 className="text-sm font-bold uppercase tracking-wider text-sky">{t("Legalitas", "Legal")}</h2>
          <dl className="mt-4 space-y-2 text-sm text-primary-foreground/85">
            <div><dt className="text-xs text-primary-foreground/60">{t("Badan usaha", "Entity")}</dt><dd>{t("Perseroan Terbatas (PT)", "Limited Liability Company (PT)")}</dd></div>
            <div><dt className="text-xs text-primary-foreground/60">NIB</dt><dd className="font-mono">{COMPANY.nib}</dd></div>
            <div><dt className="text-xs text-primary-foreground/60">NPWP</dt><dd className="font-mono">{COMPANY.npwp}</dd></div>
            <div><dt className="text-xs text-primary-foreground/60">KBLI</dt><dd>52102 · 49431 · 53201</dd></div>
          </dl>
          <SimBadge className="mt-3 text-primary-foreground" />
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <div className="container-x flex flex-col gap-2 py-5 text-xs text-primary-foreground/70 md:flex-row md:items-center md:justify-between">
          <p>© 2026 {COMPANY.legalName}.</p>
          <p className="font-medium text-primary-foreground/90">
            {t(
              "Seluruh data operasional perusahaan pada website ini adalah data simulasi.",
              "All company operational data on this website is simulated data.",
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
