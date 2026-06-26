# Design Doc: Website PODSI (Persatuan Olahraga Dayung Seluruh Indonesia)

**Tanggal:** 26 April 2026  
**Status:** Approved  
**Tech Stack:** Next.js · Tailwind CSS · Strapi · MySQL (Hostinger) · Hostinger · YouTube Embed · React Leaflet

---

## 1. Tujuan & Konteks

Website resmi PODSI berfungsi sebagai portal informasi publik untuk seluruh ekosistem olahraga dayung Indonesia. Target pengguna mencakup atlet, pengurus organisasi, media, dan masyarakat umum yang ingin mengenal olahraga dayung. Website dikelola oleh satu admin pusat dengan sistem yang dapat berkembang menjadi multi-admin seiring pertumbuhan organisasi.

---

## 2. Tech Stack

| Layer | Teknologi | Keterangan |
|---|---|---|
| Frontend | Next.js (App Router) + Tailwind CSS | Framework utama |
| CMS | Strapi | Content management + REST API |
| Database | MySQL (Hostinger) | Database utama, koneksi ke Strapi |
| Media Storage | Hostinger File Manager | Penyimpanan foto & dokumen PDF |
| Hosting | Hostinger | Frontend + Strapi (tergantung plan) |
| Streaming | YouTube Embed | Live & arsip siaran |
| Maps | React Leaflet | Peta di halaman Info Dayung, gratis tanpa API key |

> **Catatan Storage:** Foto yang diupload admin harus dikompres terlebih dahulu sebelum upload karena tidak ada auto-resize otomatis. Konfigurasi Strapi upload provider diarahkan ke Hostinger via FTP/SFTP.

---

## 3. Library

### Wajib — install dari hari pertama

| Library | Kegunaan |
|---|---|
| `shadcn/ui` | Komponen UI utama (dialog, tabs, dropdown, card, badge, dll) |
| `lucide-react` | Icon set (bundled dengan shadcn/ui) |
| `framer-motion` | Custom loader, animasi section, page transition |
| `embla-carousel-react` | Hero slider 4 slide di beranda |
| `react-hook-form` | Form kontak |
| `zod` + `@hookform/resolvers` | Validasi form |
| `date-fns` | Format tanggal di seluruh website |
| `clsx` + `tailwind-merge` | Conditional className (bundled shadcn/ui) |
| `next/font` | Load font lokal: Plus Jakarta Sans + Bebas Neue |

### Install saat halaman terkait dikerjakan

| Library | Halaman | Kegunaan |
|---|---|---|
| `react-big-calendar` | Jadwal Lomba | Kalender interaktif + dot marker per tanggal |
| `yet-another-react-lightbox` | Galeri | Lightbox foto + zoom + swipe mobile |
| `@tanstack/react-table` | Hasil Lomba | Tabel sortable, filterable, paginasi |
| `react-leaflet` + `leaflet` | Info Dayung | Peta interaktif per listing |
| `@auto-animate/react` | Berita, Jadwal | Animasi otomatis saat list filter berubah |

### Visual premium — install saat fase polish

| Library | Kegunaan |
|---|---|
| `aceternity-ui` | Efek visual premium: spotlight, gradient text — untuk Hero & Tentang PODSI |
| `magic-ui` | Animated number counter (statistik atlet), marquee (logo sponsor), shimmer button |

### Opsional / Kondisional

| Library | Kondisi |
|---|---|
| `lottie-react` | Hanya jika tim desain menyediakan file `.lottie` untuk loader |
| `swr` | Hanya jika status `isLive` navbar perlu polling real-time |

---

## 4. Navbar

### Item utama (selalu tampil)

| Item | Keterangan |
|---|---|
| Beranda | Homepage |
| Berita | Portal berita |
| Event | Kegiatan PODSI |
| Tentang PODSI | Profil organisasi |
| Kontak | Form & info kontak |
| More ▾ | Dropdown item sekunder |

### Dropdown "More"

Jadwal Lomba · Atlet · Hasil Lomba · Galeri · Live Streaming · Info Dayung

### Indikator Live

Apabila ada siaran langsung berstatus aktif, navbar menampilkan badge `● LIVE` dengan animasi kedip (CSS `@keyframes blink`) di sebelah kanan item navigasi. Badge ini link ke halaman Live Streaming.

---

## 5. Halaman: Beranda

### Fitur Loader

Saat pertama kali membuka website, tampil loading screen kustom dengan aset visual PODSI (logo + animasi Framer Motion) sebelum konten utama muncul. Loader hanya muncul saat first load, tidak pada navigasi antar halaman.

### Sections (urutan dari atas ke bawah)

1. **Hero Slider (4 slide)** — Embla Carousel
   - Slide 1: Lomba/event terbaru (data dari Strapi, otomatis)
   - Slide 2–4: Berita random dari semua kategori
   - Auto-play dengan manual navigation (dots/arrows)

2. **Berita Terbaru**
   - 3 card berita terbaru (thumbnail, kategori badge, tanggal, judul)
   - Sidebar kanan: "Event Selanjutnya" (1 event terdekat, tampil prominent dengan tanggal, nama, lokasi)
   - CTA "Lihat Semua Berita"

3. **Tentang PODSI** — ringkasan singkat + CTA ke halaman Tentang

4. **Jadwal Lomba** — preview 3 lomba upcoming (nasional & internasional)

5. **Galeri Foto** — grid preview foto terbaru

6. **Profil Atlet** — featured athletes (3–4 atlet unggulan)

7. **Sponsor & Mitra** — logo grid (Magic UI marquee)

### Live Streaming Popup

- Saat ada siaran berstatus `isLive: true` di Strapi, popup muncul otomatis saat user pertama membuka halaman
- Popup berisi: judul siaran, YouTube embed preview, tombol "Tonton Sekarang" dan "Tutup"
- Popup hanya muncul sekali per sesi (disimpan di `sessionStorage`)

---

## 6. Halaman: Berita

### Struktur Kategori

```
Berita
├── Nasional
│   ├── Event / Lomba
│   ├── Umum
│   ├── Organisasi
│   ├── Pembinaan
│   └── PODSI Provinsi
└── Internasional
    ├── Event / Lomba
    ├── Umum
    ├── Organisasi
    ├── Pembinaan
    └── PODSI Provinsi
```

### Halaman List Berita

- Filter tab: Semua · Nasional · Internasional
- Sub-filter: Event/Lomba · Umum · Organisasi · Pembinaan · PODSI Provinsi
- Layout: card grid (thumbnail, kategori badge, tanggal, judul, excerpt)
- Animasi filter: `@auto-animate/react`
- Pagination atau infinite scroll

### Halaman Detail Berita

- Konten lengkap artikel
- Tag dan kategori
- **Rekomendasi Berita Lainnya** (logika prioritas):
  1. Berita dengan tag/event yang sama (misalnya tag "Asian Games")
  2. Fallback: berita dari kategori yang sama
  3. Fallback akhir: berita terbaru

---

## 7. Halaman: Event

Berisi kegiatan umum PODSI yang bukan kompetisi, contoh: seminar, pelantikan pengurus, pelatihan pelatih, rapat kerja.

- List event dengan filter: Upcoming · Selesai
- Card: thumbnail, nama event, tanggal, lokasi, deskripsi singkat
- Halaman detail event: deskripsi lengkap, lokasi, kontak panitia

> **Catatan:** Event berbeda dari Jadwal Lomba. Event = kegiatan organisasi. Jadwal Lomba = kompetisi.

---

## 8. Halaman: Jadwal Lomba

### Struktur Kategori

```
Jadwal Lomba
├── Nasional
└── Internasional
```

### Tampilan

- **Atas:** Kalender interaktif (`react-big-calendar`) — user bisa klik tanggal untuk melihat lomba di hari tersebut. Lomba ditandai dengan dot pada kalender.
- **Bawah:** List lomba lengkap dengan `@auto-animate/react` saat filter berubah
- Filter: bulan, kategori nasional/internasional
- Tiap item: nama lomba, tanggal, lokasi, cabor, status (upcoming/selesai)

---

## 9. Halaman: Hasil Lomba

### Struktur Kategori

```
Hasil Lomba
├── Nasional
│   ├── PON
│   ├── Kejurnas
│   └── Popnas
└── Internasional
    ├── Asian Games & Kejuaraan Asia
    └── Olimpiade & Kejuaraan Dunia
```

- Tabel hasil menggunakan `@tanstack/react-table` (sortable, filterable, paginate)
- Tiap hasil lomba: nama event, tahun, lokasi, tabel hasil/medali, dokumen/foto terkait
- Filter by tahun dan cabor

---

## 10. Halaman: Tentang PODSI

### Sub-halaman / Sections

| Section | Konten |
|---|---|
| Tentang PODSI | Deskripsi umum organisasi |
| Sejarah | Timeline berdiri dan perkembangan PODSI |
| Visi & Misi | Pernyataan resmi |
| Struktur Organisasi | Bagan pengurus + foto & jabatan |
| Dokumen Resmi | AD/ART, SK, peraturan pertandingan (PDF download) |

### 5 Cabang Olahraga

Tiap cabor memiliki halaman/section penjelasan tersendiri:

- **Rowing** — sejarah, peraturan, kategori lomba, peralatan
- **Canoeing Slalom** — idem
- **Canoeing Flatwater** — idem
- **Dragon Boat** — idem
- **Stand Up Paddle** — idem

---

## 11. Halaman: Atlet

### Data per Profil Atlet

| Field | Keterangan |
|---|---|
| Foto | Foto resmi atlet (cutout, background removed) |
| Nama lengkap | — |
| Cabang olahraga | Rowing / Canoeing Slalom / dst |
| Provinsi / Klub asal | — |
| Bio singkat | Paragraf profil |
| Prestasi & medali | List pencapaian |
| Statistik lomba | Rekap keikutsertaan |
| Personal Best | Catatan waktu/jarak terbaik per nomor |

### Halaman List Atlet

- Filter by cabor dan provinsi
- Card grid: foto cutout atlet di atas background foto cabor (asset disediakan tim desain), nama, cabor, provinsi
- Statistik atlet menggunakan Magic UI animated number counter

---

## 12. Halaman: Galeri

- Grid foto dengan masonry atau uniform grid layout
- Tiap foto memiliki deskripsi (caption)
- Lightbox saat foto diklik menggunakan `yet-another-react-lightbox` (zoom + swipe mobile + keyboard nav)
- Filter by kategori/event (opsional, diputuskan saat implementasi)

---

## 13. Halaman: Live Streaming

### Layout

- **Bagian atas:** Jika ada siaran berstatus aktif (`isLive: true`) → tampil YouTube embed langsung di atas halaman, full-width, dengan label "Sedang Berlangsung"
- **Bagian bawah:** Arsip siaran selesai — card grid (thumbnail YouTube, judul, tanggal, deskripsi singkat)

### Alur Admin

1. Admin buka Strapi → buat entry "Live Streaming" baru
2. Input: judul, YouTube URL, tanggal, deskripsi
3. Toggle `isLive` → aktifkan siaran
4. Efek di frontend: badge LIVE di navbar muncul + popup di homepage + embed di halaman Live Streaming
5. Setelah selesai: admin matikan toggle `isLive` → video masuk arsip otomatis

---

## 14. Halaman: Info Dayung

Direktori ekosistem dayung Indonesia untuk memudahkan masyarakat umum menemukan informasi terkait olahraga dayung.

### Kategori Direktori

| Kategori | Konten per listing |
|---|---|
| Tempat Wisata Dayung | Nama, deskripsi, lokasi, kontak, foto, peta React Leaflet |
| Klub Dayung | Nama, cabor, deskripsi, lokasi, kontak, foto, peta React Leaflet |
| Penjual Alat Dayung | Nama toko/individu, produk yang dijual, kontak, lokasi, peta React Leaflet |

### Fitur

- Filter by provinsi
- Search by nama
- Peta interaktif per listing menggunakan `react-leaflet` (gratis, tanpa API key)
- Data dikelola oleh admin PODSI melalui Strapi

---

## 15. Halaman: Kontak

- Informasi kontak resmi PODSI (alamat, telepon, email, media sosial)
- Form "Hubungi Kami": nama, email, subjek, pesan — `react-hook-form` + `zod`
- Peta lokasi kantor menggunakan `react-leaflet`
- Form submission tersimpan di MySQL via Strapi

---

## 16. Content Management (Strapi)

### Content Types

| Type | Fields utama |
|---|---|
| Berita | judul, slug, konten, thumbnail, kategori, sub-kategori, tags, tanggal, penulis |
| Event | nama, deskripsi, tanggal_mulai, tanggal_selesai, lokasi, thumbnail, kontak_panitia |
| Jadwal Lomba | nama_lomba, tanggal, lokasi, cabor, kategori (nasional/inter), status |
| Hasil Lomba | nama_event, tanggal, lokasi, cabor, kategori_kompetisi, tabel_hasil, dokumen |
| Atlet | nama, foto, cabor, provinsi, klub, bio, prestasi, statistik, personal_best |
| Galeri | foto, deskripsi, tanggal, kategori |
| Live Streaming | judul, youtube_url, tanggal, deskripsi, isLive (boolean) |
| Info Dayung | nama, jenis (wisata/klub/penjual), deskripsi, foto, lokasi, kontak, provinsi, maps_lat, maps_lng |
| Sponsor | nama, logo, url, urutan_tampil |

### Sistem Role Admin

- **SuperAdmin:** akses penuh ke semua konten + user management (buat/hapus akun editor)
- **Editor:** bisa input dan edit konten, tidak bisa manage user
- Sistem ini sudah tersedia native di Strapi tanpa kustomisasi tambahan

---

## 17. Database (MySQL — Hostinger)

- MySQL database bawaan Hostinger sebagai database utama
- Dikoneksikan ke Strapi via environment variable `DATABASE_URL`
- Media/foto disimpan di Hostinger File Manager (bukan di database)
- Admin wajib kompres foto sebelum upload karena tidak ada auto-resize otomatis

---

## 18. Frontend Architecture (Next.js)

- App Router dengan server components untuk performa optimal
- **SSR/ISR** untuk halaman konten (berita, atlet, event) — konten ter-refresh secara berkala tanpa full rebuild
- **Static** untuk halaman yang jarang berubah (tentang, kontak)
- API calls ke Strapi REST API dari server components
- State management: React Context atau Zustand untuk status live popup dan loader state

---

## 19. Desain Visual

- **Referensi:** Homepage design yang sudah fixed (navy blue + gold theme)
- **Warna utama:** Navy blue (`#1B2E5E` approx) + Gold/Yellow accent
- **Font heading:** Bebas Neue (sporty, bold)
- **Font body:** Plus Jakarta Sans (modern, readable)
- **Gaya:** Clean, sporty, profesional — cocok untuk federasi olahraga nasional
- **Animasi:** Framer Motion untuk transisi + Aceternity UI untuk efek premium di section hero
- Semua halaman mengikuti konsep visual yang sama dengan homepage

---

## 20. Out of Scope (Tahap Pertama)

Fitur-fitur berikut tidak termasuk dalam scope pengembangan pertama dan dapat dipertimbangkan untuk fase berikutnya:

- Sistem registrasi atlet atau pendaftaran lomba online
- Fitur komentar atau forum diskusi
- Dashboard statistik real-time
- Aplikasi mobile native
- Multi-bahasa (Indonesia / Inggris)
