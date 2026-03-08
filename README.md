# Safaree - Travel Umrah Management Prototype

Prototype sistem manajemen travel umrah dengan fitur lengkap.

## Fitur

### Halaman
1. **Dashboard** - Ringkasan performa travel (stats, paket terbaru, status jamaah)
2. **Pipeline** - Kanban board untuk tracking status jamaah dari Lead hingga Berangkat
3. **Booking** - Wizard step-by-step untuk proses booking jamaah
4. **Jamaah** - Daftar semua jamaah dengan filter dan pencarian
5. **Paket** - Kelola paket umrah/haji dengan informasi seat
6. **Pembayaran** - Kelola pembayaran dan outstanding jamaah

### Komponen
- **Design Tokens** - Sistem warna dan styling konsisten
- **UI Components** - Badge, Button, Avatar, Table, Modal, Progress
- **Layout** - Sidebar navigation dengan dark theme

## Struktur Project

```
travel-prototype/
├── src/
│   ├── components/     # Komponen reusable
│   │   ├── Icon.jsx    # SVG icons
│   │   ├── Layout.jsx  # Sidebar + content layout
│   │   └── UI.jsx      # Badge, Button, Modal, etc
│   ├── pages/          # Halaman/route
│   │   ├── Dashboard.jsx
│   │   ├── Pipeline.jsx
│   │   ├── Booking.jsx
│   │   ├── Jamaah.jsx
│   │   ├── Paket.jsx
│   │   └── Pembayaran.jsx
│   ├── data/           # Data sample
│   │   └── sampleData.js
│   ├── tokens.js       # Design tokens (colors)
│   ├── App.jsx         # Main app dengan routing
│   ├── main.jsx        # Entry point
│   └── styles.css      # Global styles
├── index.html
├── package.json
└── vite.config.js
```

## Cara Menjalankan

```bash
cd travel-prototype
bun install
bun run dev
```

Kemudian buka http://localhost:5173

## Status Pipeline

1. Lead → 2. Terdaftar → 3. Booking Confirmed → 4. DP Diterima → 5. Lunas → 6. Visa Terbit → 7. Berangkat

## Teknologi

- React 18
- Vite
- DM Sans Font
- Inline Styles (no CSS framework)

## Catatan

Ini adalah prototype untuk demonstrasi UI/UX. Data masih menggunakan sample data statis. Untuk implementasi produksi, perlu ditambahkan:
- Backend API
- Database
- Authentication
- State management (Redux/Zustand)
- Form validation
- Error handling
