// Sample shipments for the tracking page. All of it is simulated data.
export type Shipment = {
  resi: string;
  service: string;
  mode: "frozen" | "chilled";
  from: [string, string];
  to: [string, string];
  status: "delivered" | "transit";
  alert: boolean;
  /** Allowed temperature band in °C. */
  band: { min: number; max: number };
  events: { time: string; id: string; en: string; done: boolean }[];
  temps: { t: string; c: number }[];
};

const series = (start: number, stepMin: number, values: number[]) =>
  values.map((c, i) => {
    const m = start + i * stepMin;
    return { t: `${String(Math.floor(m / 60)).padStart(2, "0")}.${String(m % 60).padStart(2, "0")}`, c };
  });

export const SHIPMENTS: Shipment[] = [
  {
    resi: "ICR-2611-0042",
    service: "IceRoute Express",
    mode: "frozen",
    from: ["Dapur Beku Sari, Cakung", "Dapur Beku Sari, Cakung"],
    to: ["Beji, Depok", "Beji, Depok"],
    status: "delivered",
    alert: false,
    band: { min: -25, max: -15 },
    events: [
      { time: "28 Nov 2026 · 08.12", id: "Pesanan dibuat", en: "Order created", done: true },
      { time: "28 Nov 2026 · 09.05", id: "Paket dijemput kurir (suhu −19,2°C)", en: "Picked up by courier (−19.2°C)", done: true },
      { time: "28 Nov 2026 · 09.48", id: "Tiba di Hub Cakung, masuk ruang beku", en: "Arrived at Cakung hub, placed in freezer room", done: true },
      { time: "28 Nov 2026 · 11.20", id: "Berangkat menuju alamat tujuan", en: "Out for delivery", done: true },
      { time: "28 Nov 2026 · 13.02", id: "Diterima oleh Ibu Ratna (suhu −17,6°C)", en: "Received by Mrs Ratna (−17.6°C)", done: true },
    ],
    temps: series(540, 20, [-19.2, -19.0, -18.7, -18.9, -19.4, -19.8, -19.1, -18.4, -18.0, -17.8, -18.1, -17.9, -17.6]),
  },
  {
    resi: "ICR-2611-0057",
    service: "IceRoute Max",
    mode: "frozen",
    from: ["Hub Cakung, Jakarta Timur", "Cakung hub, East Jakarta"],
    to: ["Antapani, Bandung", "Antapani, Bandung"],
    status: "delivered",
    alert: true,
    band: { min: -25, max: -15 },
    events: [
      { time: "29 Nov 2026 · 15.30", id: "Pesanan dibuat", en: "Order created", done: true },
      { time: "30 Nov 2026 · 05.10", id: "Dimuat ke truk reefer di Hub Cakung", en: "Loaded onto reefer truck at Cakung hub", done: true },
      { time: "30 Nov 2026 · 07.25", id: "Transit Purwakarta — pintu dibuka 4 menit, suhu sempat −14,6°C", en: "Purwakarta transit — door open 4 minutes, temperature briefly −14.6°C", done: true },
      { time: "30 Nov 2026 · 09.40", id: "Tiba di titik bongkar Bandung", en: "Arrived at Bandung drop point", done: true },
      { time: "30 Nov 2026 · 10.35", id: "Diterima oleh Toko Beku Antapani (suhu −18,6°C)", en: "Received by Toko Beku Antapani (−18.6°C)", done: true },
    ],
    temps: series(310, 30, [-20.1, -19.8, -19.5, -18.9, -16.2, -14.6, -17.3, -18.8, -19.2, -19.0, -18.6]),
  },
  {
    resi: "ICR-2612-0003",
    service: "IceRoute Express",
    mode: "chilled",
    from: ["Katering Sehat Nusa, Kelapa Gading", "Katering Sehat Nusa, Kelapa Gading"],
    to: ["Bintaro, Tangerang Selatan", "Bintaro, South Tangerang"],
    status: "transit",
    alert: false,
    band: { min: 2, max: 8 },
    events: [
      { time: "2 Des 2026 · 07.40", id: "Pesanan dibuat", en: "Order created", done: true },
      { time: "2 Des 2026 · 08.35", id: "Paket dijemput kurir (suhu 4,1°C)", en: "Picked up by courier (4.1°C)", done: true },
      { time: "2 Des 2026 · 09.20", id: "Tiba di Hub Cakung", en: "Arrived at Cakung hub", done: true },
      { time: "2 Des 2026 · 10.45", id: "Dalam perjalanan ke alamat tujuan", en: "On the way to the destination", done: true },
      { time: "Perkiraan 12.30", id: "Diterima penerima", en: "Received by recipient", done: false },
    ],
    temps: series(515, 20, [4.1, 3.8, 3.6, 3.9, 4.4, 5.0, 4.7, 4.2, 4.0]),
  },
];

/** Tracking numbers match regardless of case or surrounding spaces. */
export function findShipment(input: string): Shipment | undefined {
  const q = input.trim().toUpperCase();
  return SHIPMENTS.find((s) => s.resi === q);
}
