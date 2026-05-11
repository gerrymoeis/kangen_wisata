# KanGen Wisata Tour

Website travel agency berbasis Astro + Tailwind CSS. Menyediakan informasi paket wisata, armada kendaraan, galeri foto, dan formulir reservasi.

## Prasyarat

- **Node.js** v18.14.1 atau lebih tinggi
- **npm** v9.0.0 atau lebih tinggi

## Instalasi

```bash
npm install
```

## Perintah

```bash
npm run dev      # Jalankan server development di http://localhost:4321
npm run build    # Build untuk production (output di folder dist/)
npm run preview  # Preview hasil build secara lokal
```

## Struktur Folder

```
main_folder/
├── public/           # File statis (robots.txt)
├── src/
│   ├── assets/      # Gambar assets
│   ├── components/  # Komponen Astro (Navbar, Footer, Hero, dll)
│   ├── config/      # Konfigurasi site (data site, data gambar)
│   ├── layouts/      # Template layout utama
│   ├── pages/        # Halaman website
│   └── styles/       # CSS global & theme
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Teknologi

- **Astro** v6 — static site generator
- **Tailwind CSS** v4 — utility-first CSS
- **Sharp** — optimasi gambar (WebP)
- **@astrojs/sitemap** — auto-generated sitemap

## Deployment

Proyek ini siap di-deploy ke **Vercel**. Pastikan environment variable `SITE_URL` sesuai dengan domain production.