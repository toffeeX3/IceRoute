import { Button } from "@/components/ui/button";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, LockKeyhole, Snowflake } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { formField } from "@/components/site/ContactForm";
import { supabase } from "@/integrations/supabase/client";
import { useLang } from "@/lib/i18n";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/auth")({
  validateSearch: (search: Record<string, unknown>): { redirect?: string } => ({
    ...(typeof search["redirect"] === "string" ? { redirect: search["redirect"] } : {}),
  }),
  head: () => pageHead("Login Admin", "Halaman masuk khusus administrator IceRoute untuk mengelola pesanan pelanggan."),
  component: AuthPage,
});

function AuthPage() {
  const { t } = useLang();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const destination = "/admin" as const;

  useEffect(() => {
    let active = true;
    void supabase.auth.getUser().then(({ data }) => {
      if (active && data.user) void navigate({ to: destination, replace: true });
    });
    return () => {
      active = false;
    };
  }, [destination, navigate]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: String(form.get("email") ?? ""),
      password: String(form.get("password") ?? ""),
    });
    if (signInError) {
      setError(t("Email atau password tidak cocok. Silakan coba lagi.", "The email or password does not match. Please try again."));
      setBusy(false);
      return;
    }
    await navigate({ to: destination, replace: true });
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-navy-deep px-4 py-12">
      <div className="relative w-full max-w-md">
        <Link to="/" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-primary-foreground/75 hover:text-primary-foreground">
          <ArrowLeft className="size-4" />{t("Kembali ke website", "Back to website")}
        </Link>
        <div className="rounded-3xl border border-primary-foreground/15 bg-card p-7 shadow-soft sm:p-9">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-navy text-sky"><Snowflake className="size-6" /></span>
          <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-ring">IceRoute Admin</p>
          <h1 className="mt-2 text-3xl font-extrabold text-navy">{t("Selamat datang kembali", "Welcome back")}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{t("Masuk untuk mengelola pesanan pelanggan. Halaman ini khusus administrator.", "Sign in to manage customer orders. This page is for administrators only.")}</p>
          <form onSubmit={onSubmit} className="mt-7 grid gap-4">
            <label className="grid gap-1.5 text-sm font-medium">
              Email
              <input name="email" type="email" required autoComplete="username" maxLength={255} className={formField} placeholder="admin@iceroute.id" />
            </label>
            <label className="grid gap-1.5 text-sm font-medium">
              Password
              <input name="password" type="password" required autoComplete="current-password" maxLength={128} className={formField} placeholder="••••••••••••" />
            </label>
            {error ? <p role="alert" className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">{error}</p> : null}
            <Button type="submit" disabled={busy} className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-bold text-primary-foreground btn-press hover:bg-navy/90 disabled:opacity-60">
              <LockKeyhole className="size-4" />{busy ? t("Memeriksa…", "Checking…") : t("Masuk ke Panel Admin", "Sign in to Admin Panel")}
            </Button>
          </form>
          <p className="mt-5 text-xs leading-relaxed text-muted-foreground">{t("Tidak ada pendaftaran akun publik. Sesi login diverifikasi pada setiap perubahan pesanan.", "No public account registration. The login session is verified for every order change.")}</p>
        </div>
      </div>
    </div>
  );
}
