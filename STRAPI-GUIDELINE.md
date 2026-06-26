# Guideline Penggunaan Strapi CMS PODSI

Dokumen ini menjelaskan cara memakai Strapi sebagai admin panel website PODSI, termasuk konten yang bisa diedit, biaya, permission, backup, dan kesiapan publish.

## 1. Akses Admin Panel

Jalankan CMS dari root project:

```bash
npm run cms:dev
```

Buka admin panel:

```txt
http://localhost:1337/admin
```

Saat pertama kali buka, buat akun **Super Admin**. Akun ini punya akses penuh ke seluruh konten dan pengaturan.

## 2. Konten Yang Bisa Diedit Admin

Strapi sudah disiapkan dengan content type berikut:

- **Berita**: judul, slug, excerpt, konten, thumbnail, kategori, subkategori, tags, tanggal, penulis.
- **Event**: nama event, slug, deskripsi, tanggal, lokasi, kontak panitia, agenda, fasilitas, koordinat map.
- **Jadwal Lomba**: nama lomba, tanggal, lokasi, cabor, kategori nasional/internasional, status.
- **Hasil Lomba**: nama event, tahun, lokasi, cabor, kategori, tabel hasil, dokumen.
- **Atlet**: nama, foto, cabor, provinsi, klub, bio, prestasi, statistik, personal best, medali.
- **Galeri**: judul, foto, caption/deskripsi, tanggal, kategori.
- **Live Streaming**: judul, YouTube URL, tanggal, deskripsi, thumbnail, status live.
- **Info Dayung / Know More**: nama lokasi/klub/toko, jenis, deskripsi, foto, lokasi, kontak, provinsi, koordinat map.
- **Sponsor**: nama, logo, URL, urutan tampil.
- **Pesan Kontak**: pesan dari form kontak website.

## 3. Alur Kerja Admin

1. Login ke `/admin`.
2. Masuk ke **Content Manager**.
3. Pilih tipe konten, misalnya `Berita`.
4. Klik **Create new entry** untuk membuat konten baru.
5. Isi field yang wajib.
6. Klik **Save**.
7. Klik **Publish** supaya konten bisa tampil di website.

Konten yang masih draft tidak akan tampil di frontend kalau API hanya mengambil published content.

## 4. Permission Public API

Setelah akun admin dibuat:

1. Masuk ke **Settings**.
2. Pilih **Users & Permissions Plugin**.
3. Pilih **Roles**.
4. Buka role **Public**.
5. Aktifkan:
   - `find`
   - `findOne`

Untuk content type publik seperti Berita, Event, Atlet, Galeri, Live Streaming, Info Dayung, Sponsor, Jadwal, dan Hasil.

Untuk **Pesan Kontak**, aktifkan hanya:

- `create`

Jangan aktifkan `find` dan `findOne` untuk Pesan Kontak di Public role, supaya pesan dari pengunjung tidak bisa dibaca publik.

## 5. Role Admin Yang Disarankan

Gunakan role sederhana dulu:

- **Super Admin**: developer / pemilik sistem. Bisa mengatur user, schema, plugin, dan semua konten.
- **Editor**: tim konten. Bisa membuat dan mengedit berita, event, atlet, galeri, live, dan info dayung.

Untuk tahap awal, cukup 1 Super Admin dan 1-2 Editor.

## 6. Biaya Strapi

Strapi yang dipakai di project ini adalah **self-hosted Community Edition**, jadi biaya lisensi Strapi-nya **Rp0**.

Yang tetap berbayar adalah infrastruktur:

- Hosting/server untuk menjalankan Strapi.
- Database production, misalnya MySQL Hostinger.
- Storage file/foto/dokumen.
- Domain dan SSL, biasanya SSL sudah termasuk di hosting tertentu.
- Maintenance teknis: update dependency, backup, keamanan, dan monitoring.

Pilihan biaya:

- **Local development**: gratis, jalan di laptop.
- **Self-hosted di Hostinger/VPS**: Strapi gratis, bayar hosting + database.
- **Strapi Cloud**: lebih praktis karena managed hosting, tapi ada biaya layanan cloud sesuai plan.
- **Enterprise/Growth**: hanya perlu kalau butuh fitur bisnis seperti support resmi lebih kuat, audit/log/history lebih advance, atau kebutuhan enterprise.

Untuk website PODSI tahap pertama, self-hosted Community Edition sudah cukup.

## 7. Backup

Untuk production, backup minimal harus mencakup:

- Database MySQL.
- Folder uploads/media Strapi.
- File `.env` production.
- Source code `podsi-cms`.

Rekomendasi:

- Backup database harian.
- Backup media/upload mingguan atau setiap ada update besar.
- Simpan backup di lokasi berbeda dari hosting utama.

## 8. Catatan Upload Media

Sebelum upload ke Strapi:

- Kompres gambar.
- Gunakan format `.webp`, `.jpg`, atau `.png`.
- Hindari file terlalu besar.
- Untuk foto atlet cutout, gunakan PNG/WebP transparan jika perlu.
- Untuk dokumen, gunakan PDF dengan nama file yang rapi.

Strapi tidak otomatis mengoptimalkan semua media seperti CDN/image optimizer penuh, jadi disiplin ukuran file penting.

## 9. Kesiapan Publish Website

Secara lokal:

- Frontend sudah bisa build.
- CMS Strapi sudah bisa build.
- Admin panel sudah bisa jalan lokal.
- Content type utama sudah siap.

Untuk publish production, masih perlu tahap berikut:

- Pilih hosting yang support Node.js untuk Strapi.
- Setup MySQL production.
- Ubah Strapi dari SQLite lokal ke MySQL production.
- Set environment variable production.
- Setup upload folder/media production.
- Atur API permission Public.
- Sambungkan frontend sepenuhnya ke Strapi API.
- Build dan deploy frontend.
- Aktifkan SSL.
- Test semua halaman setelah deploy.

Jadi: **belum saya sarankan publish sekarang**, tapi fondasinya sudah menuju siap publish.

## 10. Command Penting

Frontend:

```bash
npm run dev
npm run build
```

CMS:

```bash
npm run cms:dev
npm run cms:build
npm run cms:start
```

Admin panel:

```txt
http://localhost:1337/admin
```

Frontend lokal:

```txt
http://localhost:5173
```
