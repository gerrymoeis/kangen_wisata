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
├── src/
│   ├── assets/      # Gambar assets
│   ├── components/   # Komponen Astro (Navbar, Footer, Hero, dll)
│   ├── config/       # Konfigurasi site (data site, data gambar)
│   ├── layouts/      # Template layout utama
│   ├── pages/        # Halaman website
│   └── styles/       # CSS global & theme
├── astro.config.mjs
├── tailwind.config.ts
├── package.json
└── tsconfig.json
```

## Teknologi

- **Astro** v6 — static site generator
- **Tailwind CSS** v4 — utility-first CSS
- **Sharp** — optimasi gambar (WebP)
- **@astrojs/sitemap** — auto-generated sitemap

## Deployment ke Cloudflare Pages

### Setup di Cloudflare Dashboard

1. Buka [Cloudflare Dashboard](https://dash.cloudflare.com/?to=/:account/workers-and-pages)
2. Pilih **Workers & Pages** → **Create application** → **Pages** → **Connect to Git**
3. Pilih repository GitHub `gerrymoeis/kangen_wisata`
4. Pada **Set up builds and deployments**, isi:
   - **Production branch:** `main`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
5. Klik **Save and Deploy**

Auto-deploy aktif — setiap push ke `main` akan trigger build & deploy otomatis.

### Preview Deployment

Pull request secara otomatis akan menghasilkan preview deployment dengan URL `*.pages.dev` untuk setiap PR.

### Catatan

- `site` URL di `astro.config.mjs` saat ini menggunakan `https://kangen-wisata-tour.pages.dev`. Ganti dengan domain kustom Anda jika perlu.
- Sitemap dan robots.txt dihasilkan otomatis pada saat build.