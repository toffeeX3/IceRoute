import graciaPhoto from "@/assets/gracia.jpeg";
import karinaPhoto from "@/assets/karina.jpeg";
import feliPhoto from "@/assets/feli.jpeg";
import ivanPhoto from "@/assets/ivan.jpeg";
import andiPhoto from "@/assets/andi.jpeg";

// Single place for company facts so a rename or new contact detail changes everywhere.
export const COMPANY = {
  brand: "IceRoute",
  legalName: "PT IceRoute",
  city: "Jakarta",
  addressLines: ["Jl. Raya Cakung Cilincing Km 2 No. 18", "Cakung, Jakarta Timur 13910"],
  phone: "0812-9022-0374",
  whatsapp: "0812-9022-0374",
  email: "pticeroute@gmail.com",
  nib: "1203000456789",
  npwp: "09.876.543.2-004.000",
  mapLat: -6.1702,
  mapLon: 106.9372,
} as const;

// Formspree endpoint, e.g. "https://formspree.io/f/abcdwxyz". Empty = forms show a "not connected" notice.
export const FORMSPREE_ENDPOINT = "";

/** `photo` is an image URL or imported asset; while empty the profile card shows the initials instead. */
type TeamMember = { name: string; role: string; photo: string };

export const TEAM: readonly [TeamMember, TeamMember, TeamMember, TeamMember, TeamMember] = [
  { name: "Gracia Tira Karla", role: "CEO", photo: graciaPhoto },
  { name: "Andi Muh Zauqwajdan", role: "COO", photo: andiPhoto },
  { name: "Feli Altifa Mahendra", role: "CMO", photo: feliPhoto },
  { name: "Karina Surya", role: "CHRO", photo: karinaPhoto },
  { name: "Ivan Ovic Ibrahim", role: "CFO", photo: ivanPhoto },
];

export const NAV = [
  { to: "/", id: "Beranda", en: "Home" },
  { to: "/layanan-tarif", id: "Layanan & Tarif", en: "Services & Rates" },
  { to: "/cara-kerja", id: "Cara Kerja", en: "How It Works" },
  { to: "/program-umkm", id: "Program UMKM", en: "MSME Program" },
  { to: "/tentang-kami", id: "Tentang Kami", en: "About Us" },
  { to: "/wawasan", id: "Wawasan", en: "Insights" },
  { to: "/karier", id: "Karier", en: "Careers" },
  { to: "/keberlanjutan", id: "Keberlanjutan", en: "Sustainability" },
  { to: "/lacak-pengiriman", id: "Lacak Pengiriman", en: "Track Shipment" },
] as const;

// The 11 footer anchors. Footer links and section headings both read
// from here so label and id can never drift apart.
export const ANALYSIS = {
  profil: { n: 1, anchor: "kenali-iceroute", id: "Kenali IceRoute", en: "Get to Know IceRoute", to: "/" },
  lingkungan: { n: 2, anchor: "pasar-kami", id: "Pasar Tempat Kami Tumbuh", en: "The Market We Grow In", to: "/tentang-kami" },
  kepemilikan: { n: 3, anchor: "badan-usaha", id: "Badan Usaha Kami", en: "Our Company Structure", to: "/tentang-kami" },
  umkm: { n: 4, anchor: "tumbuh-bersama-umkm", id: "Tumbuh Bersama UMKM", en: "Growing with Small Businesses", to: "/program-umkm" },
  mikro: { n: 5, anchor: "di-balik-tarif", id: "Di Balik Tarif Kami", en: "Behind Our Rates", to: "/layanan-tarif" },
  makro: { n: 6, anchor: "ekonomi-dalam-angka", id: "Ekonomi dalam Angka", en: "The Economy in Numbers", to: "/wawasan" },
  manajemen: { n: 7, anchor: "tim-kami", id: "Tim & Cara Kami Bekerja", en: "Our Team & How We Work", to: "/tentang-kami" },
  pemasaran: { n: 8, anchor: "pelanggan-kami", id: "Pelanggan Kami", en: "Our Customers", to: "/layanan-tarif" },
  operasi: { n: 9, anchor: "operasional", id: "Operasional Kami", en: "Our Operations", to: "/cara-kerja" },
  sdm: { n: 10, anchor: "bekerja-di-iceroute", id: "Bekerja di IceRoute", en: "Working at IceRoute", to: "/karier" },
  esg: { n: 11, anchor: "komitmen-kami", id: "Komitmen Kami", en: "Our Commitments", to: "/keberlanjutan" },
} as const;

export type AnalysisKey = keyof typeof ANALYSIS;
export const ANALYSIS_LIST = Object.values(ANALYSIS).sort((a, b) => a.n - b.n);
