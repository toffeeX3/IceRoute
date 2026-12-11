import { Bike, PackageCheck, Truck, Warehouse } from "lucide-react";

import { useLang } from "@/lib/i18n";

/** The four services, shared by the home summary and the catalogue. */
export function useServices() {
  const { t } = useLang();
  return [
    {
      Icon: Bike,
      name: "IceRoute Express",
      short: t("Kirim beku & dingin di hari yang sama se-Jabodetabek.", "Same-day frozen & chilled delivery across Greater Jakarta."),
      desc: t(
        "Kurir motor berboks insulasi dan van berpendingin menjemput ke lokasi Anda. Suhu dicatat tiap 5 menit dan bisa dipantau pelanggan.",
        "Insulated-box riders and reefer vans pick up at your door. Temperature is logged every 5 minutes and visible to your customer.",
      ),
      price: t("Mulai Rp14.000 / kiriman", "From Rp14,000 / shipment"),
      points: [t("Beku −18°C · Dingin 2–8°C", "Frozen −18°C · Chilled 2–8°C"), t("Jemput gratis min. 3 paket", "Free pickup from 3 parcels"), t("Garansi suhu atau uang kembali", "Temperature guarantee or refund")],
    },
    {
      Icon: Warehouse,
      name: "IceRoute Storage",
      short: t("Sewa cold storage per rak atau palet, tanpa kontrak panjang.", "Rent cold storage by the shelf or pallet, no long contract."),
      desc: t(
        "Titip stok di hub Cakung dengan sistem FEFO. Cocok untuk produsen rumahan yang freezer-nya sudah penuh.",
        "Keep stock at our Cakung hub under FEFO rotation. Ideal for home producers whose freezers are full.",
      ),
      price: t("Mulai Rp350.000 / rak / bulan", "From Rp350,000 / shelf / month"),
      points: [t("Bayar bulanan, bisa berhenti kapan saja", "Pay monthly, cancel anytime"), t("Stok terpantau lewat dasbor", "Stock visible on a dashboard"), t("Genset cadangan 24 jam", "24-hour backup generator")],
    },
    {
      Icon: PackageCheck,
      name: "IceRoute Packing",
      short: t("Simpan, kemas, dan kirim pesanan toko online Anda.", "Store, pack and ship your online store orders."),
      desc: t(
        "Pesanan marketplace masuk, tim kami mengemas dengan ice gel dan mengirimkannya. Anda fokus produksi dan jualan.",
        "Marketplace orders come in, our team packs them with ice gel and ships. You focus on production and sales.",
      ),
      price: t("Rp3.500 / pesanan + sewa simpan", "Rp3,500 / order + storage"),
      points: [t("Terhubung ke marketplace utama", "Connected to major marketplaces"), t("Cut-off kirim 15.00 WIB", "Shipping cut-off 15:00 WIB"), t("Kemasan insulasi tersedia", "Insulated packaging available")],
    },
    {
      Icon: Truck,
      name: "IceRoute Max",
      short: t("Kiriman antarkota berpendingin, bayar per kilogram.", "Refrigerated intercity freight, pay per kilogram."),
      desc: t(
        "Truk reefer konsolidasi rute Jakarta–Bandung dan Jakarta–Semarang, sehingga UMKM tidak perlu sewa satu truk penuh.",
        "Consolidated reefer trucks on Jakarta–Bandung and Jakarta–Semarang routes, so MSMEs never rent a whole truck.",
      ),
      price: t("Mulai Rp6.500 / kg", "From Rp6,500 / kg"),
      points: [t("Minimum 10 kg", "Minimum 10 kg"), t("Berangkat Selasa, Kamis, Sabtu", "Departs Tue, Thu, Sat"), t("Asuransi barang opsional", "Optional cargo insurance")],
    },
  ];
}


