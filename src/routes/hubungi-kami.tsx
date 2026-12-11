import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { ContactForm } from "@/components/site/ContactForm";
import { Block, Card, PageHero } from "@/components/site/ui";
import { useLang } from "@/lib/i18n";
import { pageHead } from "@/lib/seo";
import { COMPANY } from "@/lib/site";

export const Route = createFileRoute("/hubungi-kami")({
  head: () => pageHead("Hubungi Kami", "Kirim pesan ke tim IceRoute, lihat alamat hub Cakung Jakarta Timur, dan temukan kami di peta."),
  component: Page,
});

function Page() {
  const { t } = useLang();
  const { mapLat: lat, mapLon: lon } = COMPANY;
  const bbox = [lon - 0.02, lat - 0.012, lon + 0.02, lat + 0.012].join(",");

  return (
    <>
      <PageHero eyebrow={t("Hubungi Kami", "Contact Us")} title={t("Ada yang bisa kami bantu?", "How can we help?")} desc={t("Tanya tarif, jadwalkan kunjungan hub, atau ceritakan kebutuhan pengiriman Anda. Kami membalas dalam satu hari kerja.", "Ask about rates, schedule a hub visit, or tell us about your shipping needs. We reply within one business day.")} />

      <Block title={t("Kirim pesan", "Send a message")}>
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Card><ContactForm subject="Pesan dari halaman Hubungi Kami" /></Card>
          <div className="grid content-start gap-4">
            {[
              { Icon: MapPin, h: t("Alamat hub & kantor", "Hub & office address"), d: `${COMPANY.addressLines[0]}, ${COMPANY.addressLines[1]}` },
              { Icon: Phone, h: t("Telepon", "Phone"), d: COMPANY.phone },
              { Icon: MessageCircle, h: "WhatsApp", d: COMPANY.whatsapp },
              { Icon: Mail, h: "Email", d: COMPANY.email },
              { Icon: Clock, h: t("Jam layanan", "Service hours"), d: t("Senin–Sabtu 07.00–21.00 WIB", "Monday–Saturday 07:00–21:00 WIB") },
            ].map((c) => (
              <Card key={c.h} className="flex gap-4 p-5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-sky-soft text-navy"><c.Icon className="size-5" /></span>
                <div className="min-w-0"><h4 className="text-sm font-bold">{c.h}</h4><p className="text-sm text-muted-foreground">{c.d}</p></div>
              </Card>
            ))}
          </div>
        </div>
      </Block>

      <Block tone="soft" title={t("Peta lokasi", "Location map")}>
        <div className="overflow-hidden rounded-2xl border border-border shadow-soft">
          <iframe
            title={t("Peta lokasi hub IceRoute di Cakung, Jakarta Timur", "Map of the IceRoute hub in Cakung, East Jakarta")}
            src={`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lon}`}
            loading="lazy"
            className="h-[420px] w-full border-0"
          />
        </div>
      </Block>
    </>
  );
}
