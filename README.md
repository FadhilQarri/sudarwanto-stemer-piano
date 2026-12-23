# Sudarwanto Stemer Piano

Website resmi **Sudarwanto Stemer Piano** — layanan tuning piano akustik dengan pendengaran (*tuning by ear*) untuk wilayah Jadetabek, berbasis di Cibodas Baru, Kota Tangerang.

Dibangun dengan **Astro 5** dan **Tailwind CSS v4**.

## Informasi Layanan

- **Layanan:** Khusus tuning piano akustik dengan pendengaran
- **Upright Piano:** Rp 350.000 *(di luar ongkos transport)*
- **Grand Piano:** Rp 500.000 *(di luar ongkos transport)*
- **Basis Lokasi:** Jl. Hanila IV, RT.006/RW.007, Cibodas Baru, Kec. Cibodas, Kota Tangerang, Banten 15138 (`QJX3+5G`)
- **Area Layanan:** Jadetabek (Jakarta, Depok, Tangerang, Bekasi)
- **Jam Layanan:** Buka setiap hari hingga pukul 22.00 WIB (penjadwalan melalui WhatsApp)
- **WhatsApp:** `0813-8861-2734`

## Struktur Halaman

- `/` — Beranda
- `/layanan` — Layanan & Harga
- `/galeri` — Galeri instrumen & lightbox pratinjau
- `/tentang` — Tentang Bapak Sudarwanto & metode tuning dengan pendengaran
- `/area-layanan` — Cakupan Jadetabek & peta lokasi Google Maps
- `/kontak` — Form penjadwalan WhatsApp otomatis, kontak langsung, peta, & FAQ

## Pengembangan Lokal

```bash
npm install
npm run dev      # preview lokal
npm run build    # build produksi ke folder dist/
npm run preview  # preview hasil build produksi
```

## Deploy

Proyek ini bertipe static output (`dist/`) dan sudah dilengkapi konfigurasi header keamanan default untuk:

- **Netlify / Cloudflare Pages:** `public/_headers`
- **Vercel:** `vercel.json`
