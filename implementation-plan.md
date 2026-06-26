# Implementation Plan: Website PODSI
**Timeline:** 45 hari kerja  
**Tim:** 2 orang  
**Metode:** Vibe coding (AI-assisted)

---

## Tech Stack Final

| Layer | Teknologi |
|---|---|
| Frontend | Next.js (App Router) + Tailwind CSS |
| CMS | Strapi |
| Database | MySQL (Hostinger) |
| Media Storage | Hostinger File Manager |
| Hosting | Hostinger |
| Streaming | YouTube Embed |
| Maps | React Leaflet |

---

## Library Final

### Wajib — install dari hari pertama
- `shadcn/ui` — komponen UI utama
- `lucide-react` — icon set (bundled shadcn)
- `framer-motion` — loader, animasi, page transition
- `embla-carousel-react` — hero slider
- `react-hook-form` + `zod` + `@hookform/resolvers` — form kontak
- `date-fns` — format tanggal
- `clsx` + `tailwind-merge` — conditional className (bundled shadcn)
- `next/font` — Plus Jakarta Sans + Bebas Neue

### Install saat halaman terkait
- `react-big-calendar` — kalender jadwal lomba
- `yet-another-react-lightbox` — lightbox galeri
- `@tanstack/react-table` — tabel hasil lomba
- `react-leaflet` + `leaflet` — peta info dayung & kontak
- `@auto-animate/react` — animasi filter berita & jadwal

### Visual premium — fase polish
- `aceternity-ui` — efek hero & tentang PODSI
- `magic-ui` — counter statistik atlet, marquee sponsor

### Opsional
- `lottie-react` — jika tim desain provide file `.lottie`
- `swr` — jika `isLive` navbar perlu polling real-time

---

## Fase 1 — Fondasi (Hari 1–8)

### 1.1 Setup Project & Infrastruktur (Hari 1–3)
- [ ] Init Next.js App Router + Tailwind CSS
- [ ] Setup shadcn/ui + install komponen dasar (button, dialog, tabs, dropdown, card, badge, sheet)
- [ ] Install Framer Motion, Embla Carousel, date-fns, React Hook Form + Zod
- [ ] Setup Strapi (local dev) + koneksi ke MySQL lokal
- [ ] Setup repo Git + branching strategy (main, dev, feature branches)
- [ ] Deploy awal ke Hostinger (staging)
- [ ] Setup environment variables (.env.local)

### 1.2 Design System & Shared Components (Hari 4–6)
- [ ] Definisikan CSS variables: navy blue `#1B2E5E`, gold accent, spacing scale
- [ ] Setup `next/font`: Plus Jakarta Sans (body) + Bebas Neue (heading)
- [ ] Komponen `Navbar` — dropdown More + logic badge LIVE kedip
- [ ] Komponen `Footer`
- [ ] Komponen `CustomLoader` — animasi Framer Motion first load
- [ ] Komponen `LivePopup` — modal YouTube embed + sessionStorage logic
- [ ] Layout wrapper (RootLayout dengan Navbar + Footer + Loader + LivePopup)
- [ ] Komponen reusable: `NewsCard`, `EventCard`, `AtletCard`, `SectionHeader`, `Badge`, `SkeletonCard`

### 1.3 Strapi Content Types Setup (Hari 5–8) *(paralel)*
- [ ] Koneksi Strapi → MySQL Hostinger
- [ ] Konfigurasi upload provider → Hostinger File Manager
- [ ] Content Type: **Berita** (judul, slug, konten, thumbnail, kategori, sub-kategori, tags, tanggal, penulis)
- [ ] Content Type: **Event** (nama, deskripsi, tanggal_mulai, tanggal_selesai, lokasi, thumbnail, kontak_panitia)
- [ ] Content Type: **Jadwal Lomba** (nama_lomba, tanggal, lokasi, cabor, kategori, status)
- [ ] Content Type: **Hasil Lomba** (nama_event, tanggal, lokasi, cabor, kategori_kompetisi, tabel_hasil, dokumen)
- [ ] Content Type: **Atlet** (nama, foto, cabor, provinsi, klub, bio, prestasi, statistik, personal_best)
- [ ] Content Type: **Galeri** (foto, deskripsi, tanggal, kategori)
- [ ] Content Type: **Live Streaming** (judul, youtube_url, tanggal, deskripsi, isLive)
- [ ] Content Type: **Info Dayung** (nama, jenis, deskripsi, foto, lokasi, kontak, provinsi, maps_lat, maps_lng)
- [ ] Content Type: **Sponsor** (nama, logo, url, urutan_tampil)
- [ ] Setup Role: SuperAdmin + Editor
- [ ] Konfigurasi API permissions (public read, authenticated write)

---

## Fase 2 — Dummy Data (Hari 9–10)

Semua data saling terkait (atlet → event → berita → hasil lomba).

### Atlet (5 orang)
- Budi Santoso — Rowing, Jawa Barat, Klub Dayung Saguling
- Sari Dewi — Canoe Flatwater, DKI Jakarta, Klub Dayung Senayan
- Ahmad Fauzi — Dragon Boat, Jawa Tengah, Klub Dayung Rawa Pening
- Rina Kusuma — Stand Up Paddle, Bali, Klub SUP Sanur
- Dedi Prasetyo — Canoe Slalom, Sumatera Utara, Klub Dayung Toba

### Event (3 kejadian)
- Kejuaraan Nasional Dayung 2025 — Waduk Jatiluhur, 24–27 Juli 2025
- Pelatihan Pelatih Tingkat Nasional — Bandung, 15 Mei 2025
- Rapat Kerja Nasional PODSI 2025 — Jakarta, 10 Maret 2025

### Jadwal Lomba (4 lomba)
- Kejurnas Rowing 2025 (Nasional) — Agustus 2025, Palembang — upcoming
- PON 2025 Cabor Dayung (Nasional) — September 2025, Aceh — upcoming
- Asian Rowing Championship (Internasional) — Oktober 2025, Thailand — upcoming
- Kejurnas Dragon Boat 2025 (Nasional) — Juli 2025, Surabaya — selesai

### Berita (8 artikel, saling terkait)
- "Atlet Dayung Indonesia Raih Medali Emas di SEA Games 2025" — tag: SEA Games, Nasional > Prestasi (terkait Budi Santoso)
- "Tim Dayung Putra Sapu Bersih Podium Kejuaraan Nasional" — tag: Kejurnas, Nasional > Event/Lomba
- "PODSI Gelar Pelatihan Pelatih Tingkat Nasional di Bandung" — tag: Pelatihan, Nasional > Pembinaan
- "Sari Dewi Pecahkan Rekor Nasional Canoe Flatwater 500m" — tag: Rekor, Nasional > Prestasi
- "Indonesia Kirim 12 Atlet ke Asian Rowing Championship 2025" — tag: Asian Games, Internasional > Event/Lomba
- "PODSI Umumkan Susunan Pengurus Periode 2025–2029" — tag: Organisasi, Nasional > Organisasi
- "Mengenal Dragon Boat: Olahraga Tim yang Makin Populer di Indonesia" — tag: Dragon Boat, Nasional > Umum
- "PODSI Jawa Barat Ukir Prestasi di Kejurnas 2025" — tag: Kejurnas, Nasional > PODSI Provinsi

### Hasil Lomba (2 entri)
- Kejurnas Rowing 2024 (Nasional > Kejurnas) — tabel medali, Budi Santoso masuk tabel
- SEA Games 2025 Dayung (Internasional > Asian Games) — tabel peringkat tim Indonesia

### Galeri (10 foto)
- Foto Kejurnas Rowing, foto pelatihan pelatih, foto atlet Budi & Sari, foto Dragon Boat Ahmad, foto tim SEA Games

### Info Dayung (6 listing)
- Waduk Jatiluhur — Tempat Wisata, Purwakarta, Jawa Barat
- Danau Toba Rowing Center — Klub Dayung, Sumatera Utara
- Rawa Pening Water Sport — Tempat Wisata, Jawa Tengah
- Toko Alat Dayung Nusantara — Penjual, Jakarta
- Sanur SUP Center — Klub + Wisata, Bali
- Indo Rowing Equipment — Penjual, Bandung

### Live Streaming (2 entri, keduanya isLive: false — arsip)
- "Siaran Langsung Kejurnas Rowing 2024"
- "Live: Pelatihan Pelatih Nasional PODSI"

### Sponsor (3 dummy + data real dari website lama)
- KOI, Kemenpora, KONI, KORMI, Jasa Marga, Jasa Tirta II, Pelindo

---

## Fase 3 — Halaman Utama (Hari 11–28)

### 3.1 Beranda (Hari 11–15)
- [ ] Hero Slider — Embla Carousel, 4 slide, auto-play + manual nav
- [ ] Section Berita Terbaru — 3 card + sidebar Event Selanjutnya
- [ ] Section Tentang PODSI ringkasan + CTA
- [ ] Section Jadwal Lomba preview 3 upcoming
- [ ] Section Galeri Foto preview grid
- [ ] Section Profil Atlet unggulan
- [ ] Section Sponsor & Mitra — Magic UI marquee
- [ ] Integrasi LivePopup dengan data Strapi (cek isLive)
- [ ] Navbar badge LIVE (fetch status dari Strapi)

### 3.2 Berita (Hari 16–19)
- [ ] Halaman list — filter tab Nasional/Internasional + sub-filter kategori
- [ ] Animasi filter dengan `@auto-animate/react`
- [ ] Card grid dengan pagination
- [ ] Halaman detail berita — konten lengkap + tag + kategori
- [ ] Logika rekomendasi cerdas (tag → kategori → terbaru)
- [ ] SEO: meta title, description, Open Graph per artikel

### 3.3 Tentang PODSI (Hari 20–22)
- [ ] Section: Tentang, Sejarah (timeline), Visi & Misi, Struktur Organisasi, Dokumen
- [ ] Sub-halaman 5 Cabor
- [ ] PDF download untuk dokumen resmi
- [ ] Efek visual Aceternity UI di section ini

### 3.4 Atlet (Hari 23–25)
- [ ] Halaman list atlet — filter cabor + provinsi
- [ ] Card atlet (foto cutout + background cabor)
- [ ] Halaman detail atlet — semua field + Magic UI animated counter untuk statistik

### 3.5 Event (Hari 26–27)
- [ ] Halaman list event — filter Upcoming/Selesai
- [ ] Halaman detail event

### 3.6 Jadwal Lomba (Hari 27–28)
- [ ] Tab Nasional / Internasional
- [ ] `react-big-calendar` dengan dot marker
- [ ] List di bawah kalender + `@auto-animate/react` saat filter berubah

---

## Fase 4 — Halaman Sekunder (Hari 29–37)

### 4.1 Hasil Lomba (Hari 29–31)
- [ ] Struktur kategori: Nasional (PON, Kejurnas, Popnas) + Internasional
- [ ] Tabel `@tanstack/react-table` — sortable, filterable, paginate
- [ ] Filter by tahun dan cabor
- [ ] Download dokumen terkait

### 4.2 Galeri (Hari 32–33)
- [ ] Grid foto (masonry atau uniform)
- [ ] `yet-another-react-lightbox` — zoom + swipe mobile + keyboard nav
- [ ] Caption per foto

### 4.3 Live Streaming (Hari 34–35)
- [ ] YouTube embed jika isLive: true (full-width + label "Sedang Berlangsung")
- [ ] Grid arsip siaran selesai

### 4.4 Info Dayung (Hari 35–36)
- [ ] Tab: Tempat Wisata · Klub Dayung · Penjual Alat
- [ ] Card per listing + `react-leaflet` peta interaktif
- [ ] Filter by provinsi + search by nama

### 4.5 Kontak (Hari 37)
- [ ] Form React Hook Form + Zod
- [ ] Submit ke MySQL via Strapi API
- [ ] `react-leaflet` peta kantor PODSI
- [ ] Info kontak resmi

---

## Fase 5 — Polish & QA (Hari 38–43)

- [ ] Install & integrasi Aceternity UI (hero, tentang PODSI)
- [ ] Install & integrasi Magic UI (counter atlet, marquee sponsor, shimmer button)
- [ ] Skeleton loading semua halaman yang fetch data
- [ ] Empty state yang baik (ilustrasi + teks ramah) untuk konten kosong
- [ ] Error state (404 custom, gagal fetch)
- [ ] Responsive check semua halaman (mobile, tablet, desktop)
- [ ] Breadcrumb di halaman detail
- [ ] Back to top button di halaman panjang
- [ ] SEO: sitemap.xml, robots.txt, meta per halaman, Open Graph berita
- [ ] Performance audit Lighthouse — target score 80+
- [ ] Aksesibilitas dasar (alt text, keyboard nav, color contrast)
- [ ] Cross-browser check (Chrome, Firefox, Safari mobile)
- [ ] Test alur admin: input konten Strapi → tampil di frontend
- [ ] Test live streaming flow end-to-end

---

## Fase 6 — Launch Prep (Hari 44–45)

- [ ] Konfirmasi plan Hostinger (Shared/Cloud/VPS) → tentukan setup deploy Strapi
- [ ] Setup domain production + SSL
- [ ] Environment variables production di Hostinger
- [ ] Deploy Next.js ke Hostinger
- [ ] Deploy Strapi (Hostinger jika support Node.js, atau Railway jika Shared Hosting)
- [ ] Final smoke test semua halaman di production
- [ ] Handover ke admin: panduan singkat pakai Strapi
- [ ] Hapus/replace dummy data atau biarkan admin yang ganti

---

## Ringkasan Timeline

| Fase | Hari | Fokus |
|---|---|---|
| 1 — Fondasi | 1–8 | Setup + design system + Strapi schema + MySQL |
| 2 — Dummy Data | 9–10 | Seed data saling terkait |
| 3 — Halaman Utama | 11–28 | Beranda, Berita, Tentang, Atlet, Event, Jadwal |
| 4 — Halaman Sekunder | 29–37 | Hasil Lomba, Galeri, Live, Info Dayung, Kontak |
| 5 — Polish & QA | 38–43 | Visual premium, responsive, SEO, performance |
| 6 — Launch | 44–45 | Deploy production + handover |

---

## Saran Pembagian Kerja

**Orang A — Frontend/UI:**
Beranda, Berita, Atlet, Galeri, Live Streaming, Info Dayung + semua shared components + visual premium (Aceternity, Magic UI)

**Orang B — Backend/Data + halaman data-heavy:**
Setup Strapi + MySQL, dummy data, Jadwal Lomba, Hasil Lomba, Tentang PODSI, Kontak, SEO & deploy

Fase 5 (polish & QA) dikerjakan bersama.
