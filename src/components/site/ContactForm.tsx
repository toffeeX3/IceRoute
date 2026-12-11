import { useState, type FormEvent, type ReactNode } from "react";
import { toast } from "sonner";

import { FORMSPREE_ENDPOINT } from "@/lib/site";
import { useLang } from "@/lib/i18n";

const field =
  "w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-hidden transition focus:border-ring focus:ring-3 focus:ring-ring/25";

/** Formspree-backed form. `subject` tags the message; `extra` adds form-specific fields. */
export function ContactForm({ subject, extra, submitLabel }: { subject: string; extra?: ReactNode; submitLabel?: string }) {
  const { t } = useLang();
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!FORMSPREE_ENDPOINT) {
      toast.info(
        t(
          "Form belum terhubung ke Formspree. Pesan belum terkirim.",
          "This form is not connected to Formspree yet. Your message was not sent.",
        ),
      );
      return;
    }
    setBusy(true);
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      toast.success(t("Terima kasih! Pesan Anda sudah terkirim.", "Thank you! Your message has been sent."));
    } catch {
      toast.error(t("Pesan gagal terkirim. Coba lagi sebentar lagi.", "Message failed to send. Please try again shortly."));
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <input type="hidden" name="_subject" value={subject} />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-medium">
          {t("Nama lengkap", "Full name")}
          <input name="nama" required maxLength={100} className={field} placeholder="Sari Wulandari" />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          {t("Nama usaha", "Business name")}
          <input name="usaha" maxLength={100} className={field} placeholder="Dapur Beku Sari" />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          Email
          <input name="email" type="email" required maxLength={255} className={field} placeholder="nama@email.com" />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          {t("No. WhatsApp", "WhatsApp number")}
          <input name="whatsapp" type="tel" maxLength={20} className={field} placeholder="0812-xxxx-xxxx" />
        </label>
      </div>
      {extra}
      <label className="grid gap-1.5 text-sm font-medium">
        {t("Pesan", "Message")}
        <textarea name="pesan" required maxLength={1000} rows={4} className={field} placeholder={t("Ceritakan kebutuhan pengiriman atau penyimpanan Anda…", "Tell us about your delivery or storage needs…")} />
      </label>
      <button
        type="submit"
        disabled={busy}
        className="justify-self-start rounded-full bg-navy px-7 py-3 text-sm font-bold text-primary-foreground btn-press hover:bg-navy/90 disabled:opacity-60"
      >
        {busy ? t("Mengirim…", "Sending…") : (submitLabel ?? t("Kirim Pesan", "Send Message"))}
      </button>
    </form>
  );
}

export const formField = field;
