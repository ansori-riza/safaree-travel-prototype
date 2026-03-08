// ─── SAMPLE DATA ───────────────────────────────────────────────────────────────
export const jamaahData = [
  { id: "JMH-001", nama: "Siti Aminah", paspor: "A1234567", paket: "Reguler 9 Hari", cabang: "Jakarta Sel.", status: "Visa Terbit", bayar: 25000000, out: 0, dok: 4 },
  { id: "JMH-002", nama: "Budi Santoso", paspor: "B9876543", paket: "Reguler 9 Hari", cabang: "Bandung", status: "Lunas", bayar: 20000000, out: 5000000, dok: 3 },
  { id: "JMH-003", nama: "Ahmad Yani", paspor: "C4567890", paket: "VIP 12 Hari", cabang: "Jakarta Sel.", status: "DP Diterima", bayar: 10000000, out: 20000000, dok: 2 },
  { id: "JMH-004", nama: "Fatimah Zahra", paspor: "D1122334", paket: "Reguler 9 Hari", cabang: "Surabaya", status: "Terdaftar", bayar: 0, out: 25000000, dok: 1 },
  { id: "JMH-005", nama: "Hasan Abdullah", paspor: "E5566778", paket: "Reguler 9 Hari", cabang: "Jakarta Sel.", status: "Lead", bayar: 0, out: 25000000, dok: 0 },
  { id: "JMH-006", nama: "Aisyah Putri", paspor: "F9988776", paket: "VIP 12 Hari", cabang: "Medan", status: "Booking Confirmed", bayar: 5000000, out: 25000000, dok: 2 },
  { id: "JMH-007", nama: "Umar Hadi", paspor: "G1231231", paket: "Reguler 9 Hari", cabang: "Bandung", status: "Lunas", bayar: 25000000, out: 0, dok: 6 },
  { id: "JMH-008", nama: "Khadijah Nur", paspor: "H4564564", paket: "VIP 12 Hari", cabang: "Jakarta Sel.", status: "Visa Terbit", bayar: 30000000, out: 0, dok: 5 },
];

export const paketData = [
  { id: "PKT-001", nama: "Reguler 9 Hari", tgl: "15 Mar 2026", harga: 25000000, seat: 40, terisi: 32 },
  { id: "PKT-002", nama: "VIP 12 Hari", tgl: "22 Apr 2026", harga: 30000000, seat: 20, terisi: 15 },
  { id: "PKT-003", nama: "Haji Plus", tgl: "10 Mei 2026", harga: 45000000, seat: 15, terisi: 10 },
  { id: "PKT-004", nama: "Reguler 9 Hari", tgl: "05 Jun 2026", harga: 25000000, seat: 40, terisi: 8 },
];

export const leadsData = [
  { id: "LD-001", nama: "Rahman Wijaya", wa: "081234567890", sumber: "Portal Website", tgl: "28 Feb 2026", status: "baru" },
  { id: "LD-002", nama: "Sri Wahyuni", wa: "082345678901", sumber: "Walk-in", tgl: "01 Mar 2026", status: "follow_up" },
  { id: "LD-003", nama: "Agus Setiawan", wa: "083456789012", sumber: "Referral", tgl: "02 Mar 2026", status: "baru" },
];

// Status pipeline untuk Kanban
export const statusPipeline = [
  { key: "Lead", label: "Lead", color: "#1D4ED8" },
  { key: "Terdaftar", label: "Terdaftar", color: "#0F766E" },
  { key: "Booking Confirmed", label: "Booking Confirmed", color: "#B45309" },
  { key: "DP Diterima", label: "DP Diterima", color: "#B45309" },
  { key: "Lunas", label: "Lunas", color: "#15803D" },
  { key: "Visa Terbit", label: "Visa Terbit", color: "#15803D" },
  { key: "Berangkat", label: "Berangkat", color: "#0F766E" },
];
