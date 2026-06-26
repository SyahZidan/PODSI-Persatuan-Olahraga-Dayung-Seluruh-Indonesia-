"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
async function createIfEmpty(strapi, uid, entries) {
    const count = await strapi.db.query(uid).count();
    if (count > 0) {
        return;
    }
    for (const entry of entries) {
        await strapi.db.query(uid).create({
            data: {
                ...entry,
                publishedAt: new Date(),
            },
        });
    }
}
exports.default = {
    /**
     * An asynchronous register function that runs before
     * your application is initialized.
     *
     * This gives you an opportunity to extend code.
     */
    register( /* { strapi }: { strapi: Core.Strapi } */) { },
    /**
     * An asynchronous bootstrap function that runs before
     * your application gets started.
     *
     * This gives you an opportunity to set up your data model,
     * run jobs, or perform some special logic.
     */
    async bootstrap({ strapi }) {
        await createIfEmpty(strapi, "api::berita.berita", [
            {
                judul: "Atlet Dayung Indonesia Raih Medali Emas di SEA Games 2025",
                slug: "atlet-dayung-indonesia-raih-medali-emas-di-sea-games-2025",
                excerpt: "Kontingen dayung Indonesia kembali menorehkan prestasi penting di level Asia Tenggara.",
                konten: "Kontingen dayung Indonesia kembali menorehkan prestasi penting di level Asia Tenggara.\n\nHasil ini menjadi bukti bahwa pembinaan berjenjang dari klub, daerah, hingga pelatnas mulai menunjukkan dampak nyata.",
                kategori: "Nasional",
                subKategori: "Prestasi",
                tags: ["SEA Games", "Medali"],
                tanggal: "2025-05-15",
                penulis: "Tim Redaksi PODSI",
            },
            {
                judul: "PODSI Gelar Pelatihan Pelatih Tingkat Nasional di Bandung",
                slug: "podsi-gelar-pelatihan-pelatih-tingkat-nasional-di-bandung",
                excerpt: "Program pelatihan pelatih disiapkan untuk menyamakan standar pembinaan dayung nasional.",
                konten: "Program ini mempertemukan pelatih dari berbagai provinsi.\n\nMateri utama meliputi periodisasi latihan, evaluasi performa, dan pendekatan sport science.",
                kategori: "Nasional",
                subKategori: "Pembinaan",
                tags: ["Pelatihan", "Pembinaan"],
                tanggal: "2025-05-10",
                penulis: "Bidang Pembinaan PODSI",
            },
        ]);
        await createIfEmpty(strapi, "api::event.event", [
            {
                nama: "Pelatihan Pelatih Tingkat Nasional",
                slug: "pelatihan-pelatih-tingkat-nasional",
                ringkasan: "Workshop nasional untuk penguatan metode latihan dan evaluasi atlet.",
                deskripsi: "Program peningkatan kompetensi pelatih dayung dari seluruh Indonesia melalui seminar, workshop, dan praktik lapangan.",
                tanggalMulai: "2025-05-15T08:00:00.000Z",
                tanggalSelesai: "2025-05-18T10:00:00.000Z",
                lokasi: "Bandung, Jawa Barat",
                kontakPanitia: "pelatihan@podsi.or.id",
                host: "Bidang Pembinaan PODSI",
                fokus: "Penyamaan pendekatan latihan nasional.",
                targetPeserta: "Pelatih daerah dan instruktur klub.",
                agenda: ["Kurikulum pembinaan", "Analisis performa", "Workshop periodisasi"],
                fasilitas: ["Ruang seminar", "Area praktik", "Materi digital"],
                mapsLat: -6.9175,
                mapsLng: 107.6191,
            },
        ]);
        await createIfEmpty(strapi, "api::jadwal-lomba.jadwal-lomba", [
            {
                namaLomba: "Kejurnas Rowing 2025",
                slug: "kejurnas-rowing-2025",
                tanggal: "2025-08-15",
                tanggalSelesai: "2025-08-18",
                lokasi: "Palembang, Sumatera Selatan",
                cabor: "Rowing",
                kategori: "Nasional",
                status: "upcoming",
                level: "Kejurnas",
            },
            {
                namaLomba: "Asian Rowing Championship 2025",
                slug: "asian-rowing-championship-2025",
                tanggal: "2025-10-05",
                tanggalSelesai: "2025-10-08",
                lokasi: "Pattaya, Thailand",
                cabor: "Rowing",
                kategori: "Internasional",
                status: "upcoming",
                level: "Championship",
            },
        ]);
        await createIfEmpty(strapi, "api::atlet.atlet", [
            {
                nama: "Budi Santoso",
                slug: "budi-santoso",
                cabor: "Rowing",
                provinsi: "Jawa Barat",
                klub: "Klub Dayung Saguling",
                bio: "Atlet rowing spesialis nomor single sculls dengan pengalaman nasional dan internasional.",
                prestasi: ["Emas SEA Games 2025 Single Sculls", "Juara Kejurnas Rowing 2024"],
                statistik: { starts: 28, podiums: 17, nationalTitles: 6 },
                personalBest: { "2000m single sculls": "6:48.20", "1000m ergometer": "3:01.10" },
                medali: { gold: 3, silver: 1, bronze: 1 },
                tempatLahir: "Bandung",
                tanggalLahir: "1999-02-14",
                pelatih: "Rahmat Hidayat",
                baseCamp: "Waduk Saguling",
            },
        ]);
        await createIfEmpty(strapi, "api::info-dayung.info-dayung", [
            {
                nama: "Waduk Jatiluhur",
                slug: "waduk-jatiluhur",
                jenis: "Tempat Wisata",
                deskripsi: "Lokasi favorit untuk kompetisi nasional dan latihan air tenang.",
                lokasi: "Waduk Jatiluhur, Purwakarta",
                kota: "Purwakarta",
                kontak: "+62 812 9000 1001",
                provinsi: "Jawa Barat",
                specialties: ["Rowing", "Wisata Air", "Event Nasional"],
                jamOperasional: "06.00 - 18.00 WIB",
                mapsLat: -6.5355,
                mapsLng: 107.4052,
            },
        ]);
        await createIfEmpty(strapi, "api::live-streaming.live-streaming", [
            {
                judul: "Siaran Langsung Kejurnas Rowing 2024",
                youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
                tanggal: "2024-07-18T08:00:00.000Z",
                deskripsi: "Arsip siaran final rowing nasional.",
                isLive: false,
            },
        ]);
        await createIfEmpty(strapi, "api::sponsor.sponsor", [
            { nama: "KOI", url: "#", urutanTampil: 1 },
            { nama: "Kemenpora", url: "#", urutanTampil: 2 },
            { nama: "KONI", url: "#", urutanTampil: 3 },
        ]);
    },
};
