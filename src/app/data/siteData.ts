import atlet1 from "../../imports/atlet1.png";
import atlet2 from "../../imports/atlet2.png";
import atlet3 from "../../imports/atlet3.png";
import atlet4 from "../../imports/atlet4.png";
import atlet5 from "../../imports/atlet5.png";
import atlet6 from "../../imports/atlet6.png";

export type NewsItem = {
  id: number;
  title: string;
  excerpt: string;
  date: Date;
  category: string;
  mainCategory: "Nasional" | "Internasional";
  tags: string[];
  image: string;
  slug: string;
  author: string;
  content: string[];
};

export type EventItem = {
  id: number;
  title: string;
  description: string;
  startDate: Date;
  endDate: Date;
  location: string;
  type: string;
  status: "upcoming" | "selesai";
  contact: string;
  image: string;
  participants: number;
  agenda: string[];
  host: string;
  focus: string;
  audience: string;
  keyPoints: string[];
  facilities: string[];
  mapQuery: string;
};

export type ScheduleItem = {
  id: number;
  title: string;
  date: Date;
  endDate?: Date;
  location: string;
  type: "Nasional" | "Internasional";
  status: "upcoming" | "selesai";
  discipline: string;
  level: string;
};

export type AthleteItem = {
  id: number;
  name: string;
  nickname: string;
  sport: string;
  province: string;
  club: string;
  image: string;
  role: string;
  placeOfBirth: string;
  dateOfBirth: string;
  age: number;
  heightCm: number;
  weightKg: number;
  coach: string;
  trainingBase: string;
  medals: number;
  medalsBreakdown: {
    gold: number;
    silver: number;
    bronze: number;
  };
  bio: string;
  achievements: string[];
  profileSpecs: string[];
  stats: {
    starts: number;
    podiums: number;
    nationalTitles: number;
  };
  personalBest: string[];
  history: {
    year: string;
    label: string;
    detail: string;
  }[];
  personalBestResults: {
    event: string;
    result: string;
    medal: string;
    age: string;
    competition: string;
    location: string;
    date: string;
  }[];
  previousResults: {
    rank: string;
    event: string;
    result: string;
    points: string;
    stage: string;
    age: string;
    competition: string;
    location: string;
    date: string;
  }[];
};

export type ResultItem = {
  id: number;
  eventName: string;
  category: "Nasional" | "Internasional";
  competitionClass: string;
  year: number;
  location: string;
  sport: string;
  documentLabel: string;
  standings: { rank: string; contingent: string; medal: string; notes: string }[];
};

export type GalleryItem = {
  id: number;
  title: string;
  category: string;
  date: Date;
  image: string;
  caption: string;
};

export type LiveItem = {
  id: number;
  title: string;
  date: Date;
  description: string;
  youtubeUrl: string;
  thumbnail: string;
  isLive: boolean;
};

export type DirectoryItem = {
  id: number;
  name: string;
  type: "Tempat Wisata" | "Klub Dayung" | "Penjual Alat";
  province: string;
  city: string;
  image: string;
  contact: string;
  description: string;
  specialties: string[];
  mapQuery: string;
  mapsLat: number;
  mapsLng: number;
  hours: string;
};

export const newsItems: NewsItem[] = [
  {
    id: 1,
    title: "Atlet Dayung Indonesia Raih Medali Emas di SEA Games 2025",
    excerpt:
      "Prestasi membanggakan diraih oleh kontingen dayung Indonesia di ajang SEA Games 2025 dengan meraih medali emas di beberapa nomor pertandingan.",
    date: new Date(2025, 4, 15),
    category: "Prestasi",
    mainCategory: "Nasional",
    tags: ["SEA Games", "Medali Emas", "Rowing"],
    image:
      "https://images.unsplash.com/photo-1633614027197-44f01c3ba7c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    slug: "atlet-dayung-indonesia-emas-seagames-2025",
    author: "Tim Redaksi PODSI",
    content: [
      "Prestasi membanggakan kembali diraih oleh kontingen dayung Indonesia di ajang SEA Games 2025. Tim dayung Indonesia berhasil meraih medali emas di beberapa nomor pertandingan, membuktikan konsistensi pembinaan nasional di level regional.",
      "Budi Santoso, atlet rowing asal Jawa Barat, menjadi salah satu sorotan utama setelah finis terdepan di nomor Single Sculls putra. Ia menampilkan tempo yang stabil sejak start hingga 500 meter terakhir.",
      "Di sektor putri, Sari Dewi juga mencatat kemenangan penting pada nomor Canoe Flatwater 500 meter. Hasil tersebut memperkuat posisi Indonesia dalam peta persaingan olahraga dayung Asia Tenggara.",
      "PODSI menegaskan bahwa capaian ini akan menjadi fondasi untuk menyiapkan tim menuju Asian Rowing Championship dan agenda multi-event berikutnya."
    ]
  },
  {
    id: 2,
    title: "Tim Dayung Putra Sapu Bersih Podium Kejuaraan Nasional",
    excerpt:
      "Tim dayung putra berhasil mendominasi podium dalam Kejuaraan Nasional Dayung 2025 yang diselenggarakan di Waduk Jatiluhur.",
    date: new Date(2025, 4, 12),
    category: "Event Lomba",
    mainCategory: "Nasional",
    tags: ["Kejurnas", "Rowing"],
    image:
      "https://images.unsplash.com/photo-1652017771620-94e53c9edd94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    slug: "tim-dayung-putra-sapu-bersih-podium",
    author: "Media PODSI",
    content: [
      "Persaingan kelas putra di Kejurnas 2025 berlangsung ketat, namun beberapa nomor final berhasil dikuasai tim unggulan dari Jawa Barat dan Sumatera Selatan.",
      "Dominasi tersebut terlihat dari konsistensi waktu tempuh serta soliditas strategi di fase start dan sprint akhir.",
      "Panitia menyebut Kejurnas tahun ini sebagai salah satu edisi dengan partisipasi provinsi paling merata dalam lima tahun terakhir."
    ]
  },
  {
    id: 3,
    title: "PODSI Gelar Pelatihan Pelatih Tingkat Nasional di Bandung",
    excerpt:
      "Dalam upaya meningkatkan kualitas pembinaan atlet dayung, PODSI menggelar pelatihan pelatih tingkat nasional di Bandung.",
    date: new Date(2025, 4, 10),
    category: "Pembinaan",
    mainCategory: "Nasional",
    tags: ["Pelatihan", "Pembinaan"],
    image:
      "https://images.unsplash.com/photo-1767987324591-f09673146115?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    slug: "pelatihan-pelatih-tingkat-nasional-bandung",
    author: "Divisi Pembinaan PODSI",
    content: [
      "Pelatihan nasional ini dirancang untuk menyelaraskan metode latihan, evaluasi fisik, dan pendekatan sport science bagi pelatih di berbagai daerah.",
      "Materi menekankan periodisasi latihan, penguatan teknik dasar, serta pemanfaatan analisis video untuk koreksi performa atlet.",
      "Bandung dipilih karena kesiapan fasilitas dan kedekatan dengan komunitas pelatih aktif dari beberapa provinsi."
    ]
  },
  {
    id: 4,
    title: "Sari Dewi Pecahkan Rekor Nasional Canoe Flatwater 500m",
    excerpt:
      "Atlet canoe flatwater Sari Dewi mencatatkan rekor nasional baru pada nomor 500 meter putri dalam ajang Kejuaraan Nasional.",
    date: new Date(2025, 3, 28),
    category: "Prestasi",
    mainCategory: "Nasional",
    tags: ["Rekor", "Canoe Flatwater"],
    image:
      "https://images.unsplash.com/photo-1771616555335-a83c5b2fe682?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    slug: "sari-dewi-rekor-nasional-canoe-flatwater",
    author: "Tim Statistik PODSI",
    content: [
      "Catatan waktu terbaru Sari Dewi menjadi salah satu hasil paling menonjol dalam kalender kompetisi nasional tahun ini.",
      "Rekor tersebut lahir dari program latihan yang fokus pada efisiensi stroke dan kekuatan daya ledak di 200 meter terakhir.",
      "PODSI menilai performa ini membuka peluang kuat untuk persiapan event internasional."
    ]
  },
  {
    id: 5,
    title: "Indonesia Kirim 12 Atlet ke Asian Rowing Championship 2025",
    excerpt:
      "PODSI secara resmi mengirimkan 12 atlet terbaik Indonesia untuk berkompetisi di Asian Rowing Championship 2025 di Thailand.",
    date: new Date(2025, 3, 20),
    category: "Event Lomba",
    mainCategory: "Internasional",
    tags: ["Asian Championship", "Rowing"],
    image:
      "https://images.unsplash.com/photo-1501117251959-59533d62881e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    slug: "indonesia-kirim-atlet-asian-rowing-championship",
    author: "Sekretariat Timnas PODSI",
    content: [
      "Sebanyak 12 atlet terpilih dari hasil evaluasi nasional diberangkatkan untuk mewakili Indonesia pada kejuaraan Asia.",
      "Komposisi tim mencakup nomor sculls, pair, dan beberapa kelas canoe yang berkembang pesat dalam dua musim terakhir.",
      "Kejuaraan ini juga dipakai sebagai ajang ukur kesiapan menuju target prestasi jangka menengah."
    ]
  },
  {
    id: 6,
    title: "PODSI Umumkan Susunan Pengurus Periode 2025-2029",
    excerpt:
      "Persatuan Olahraga Dayung Seluruh Indonesia mengumumkan susunan pengurus baru untuk periode 2025-2029 hasil Musyawarah Nasional.",
    date: new Date(2025, 3, 15),
    category: "Organisasi",
    mainCategory: "Nasional",
    tags: ["Organisasi", "Munas"],
    image:
      "https://images.unsplash.com/photo-1590330813083-fc22d4b6a48c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    slug: "podsi-susunan-pengurus-2025-2029",
    author: "Sekretariat PODSI",
    content: [
      "Struktur pengurus baru menekankan penguatan pembinaan, digitalisasi informasi, dan kerja sama lintas daerah.",
      "Periode ini diarahkan untuk memperkuat kesinambungan program atlet muda dan peningkatan kualitas kompetisi nasional."
    ]
  },
  {
    id: 7,
    title: "Mengenal Dragon Boat: Olahraga Tim yang Makin Populer di Indonesia",
    excerpt:
      "Dragon Boat semakin diminati masyarakat Indonesia. Kenali sejarah, aturan, dan daya tarik olahraga dayung tim yang penuh semangat ini.",
    date: new Date(2025, 3, 8),
    category: "Umum",
    mainCategory: "Nasional",
    tags: ["Dragon Boat", "Edukasi"],
    image:
      "https://images.unsplash.com/photo-1590330813083-fc22d4b6a48c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    slug: "mengenal-dragon-boat-indonesia",
    author: "Redaksi Edukasi PODSI",
    content: [
      "Dragon Boat menawarkan kombinasi kekompakan, ritme, dan kekuatan kolektif yang membuatnya menarik untuk publik luas.",
      "Di Indonesia, kelas ini tumbuh seiring maraknya festival air dan pembinaan komunitas di kota-kota besar."
    ]
  },
  {
    id: 8,
    title: "PODSI Jawa Barat Ukir Prestasi di Kejurnas 2025",
    excerpt:
      "Kontingen PODSI Jawa Barat tampil memukau dengan meraih berbagai medali di Kejuaraan Nasional Dayung 2025 di Jatiluhur.",
    date: new Date(2025, 2, 25),
    category: "PODSI Provinsi",
    mainCategory: "Nasional",
    tags: ["Kejurnas", "Jawa Barat"],
    image:
      "https://images.unsplash.com/photo-1625795893666-a67ceb0b0595?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    slug: "podsi-jawa-barat-kejurnas-2025",
    author: "Kontributor Daerah",
    content: [
      "Pencapaian Jawa Barat dalam Kejurnas 2025 menjadi hasil dari pembinaan berjenjang yang konsisten dari level klub hingga provinsi.",
      "Beberapa nomor andalan kembali menyumbang medali dan mempertegas status mereka sebagai kekuatan utama."
    ]
  }
];

export const eventItems: EventItem[] = [
  {
    id: 1,
    title: "Kejuaraan Nasional Dayung 2025",
    description:
      "Ajang kompetisi dayung terbesar tingkat nasional yang mempertemukan atlet-atlet terbaik dari seluruh provinsi di Indonesia. Event ini menjadi ajang seleksi untuk tim nasional.",
    startDate: new Date(2025, 6, 24),
    endDate: new Date(2025, 6, 27),
    location: "Waduk Jatiluhur, Purwakarta",
    type: "Lomba Nasional",
    status: "upcoming",
    contact: "panitia@podsi.or.id",
    image:
      "https://images.unsplash.com/photo-1652017771620-94e53c9edd94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    participants: 250,
    host: "PODSI Pusat bersama Pengprov PODSI Jawa Barat",
    focus: "Seleksi atlet elite, pemetaan kekuatan provinsi, dan validasi performa jelang agenda multi-event.",
    audience: "Atlet, pelatih, ofisial kontingen, media olahraga, dan penggemar dayung nasional.",
    agenda: [
      "Technical meeting kontingen",
      "Babak penyisihan dan repechage",
      "Final nomor utama",
      "Penutupan dan penghargaan"
    ],
    keyPoints: ["42 nomor dipertandingkan", "Sistem race bertahap selama 4 hari", "Area spectator dan media desk tersedia"],
    facilities: ["Venue race air tenang", "Area recovery athlete", "Zona tim dan boat park", "Tribun penonton terbatas"],
    mapQuery: "Waduk Jatiluhur Purwakarta"
  },
  {
    id: 2,
    title: "Pelatihan Pelatih Tingkat Nasional",
    description:
      "Program peningkatan kompetensi pelatih dayung dari seluruh Indonesia melalui seminar, workshop, dan praktik lapangan bersama instruktur bersertifikasi internasional.",
    startDate: new Date(2025, 4, 15),
    endDate: new Date(2025, 4, 18),
    location: "Bandung, Jawa Barat",
    type: "Pelatihan",
    status: "selesai",
    contact: "pelatihan@podsi.or.id",
    image:
      "https://images.unsplash.com/photo-1767987324591-f09673146115?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    participants: 45,
    host: "Bidang Pembinaan PODSI",
    focus: "Penyamaan pendekatan periodisasi latihan, evaluasi performa, dan sport science untuk pelatih daerah.",
    audience: "Pelatih daerah, instruktur klub, dan pendamping atlet muda.",
    agenda: [
      "Kurikulum pembinaan nasional",
      "Analisis performa atlet",
      "Workshop periodisasi latihan",
      "Praktik lapangan dan evaluasi"
    ],
    keyPoints: ["Kelas teori dan praktik lapangan", "Sertifikat partisipasi nasional", "Studi kasus program latihan 12 minggu"],
    facilities: ["Ruang seminar", "Area simulasi teknik", "Clinic coaching", "Materi digital peserta"],
    mapQuery: "Bandung Jawa Barat"
  },
  {
    id: 3,
    title: "Rapat Kerja Nasional PODSI 2025",
    description:
      "Rapat Kerja Nasional membahas program kerja, evaluasi kinerja, dan penyusunan strategi pengembangan olahraga dayung Indonesia periode berikutnya.",
    startDate: new Date(2025, 2, 10),
    endDate: new Date(2025, 2, 12),
    location: "Jakarta Convention Center",
    type: "Rapat Organisasi",
    status: "selesai",
    contact: "sekretariat@podsi.or.id",
    image:
      "https://images.unsplash.com/photo-1590330813083-fc22d4b6a48c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    participants: 120,
    host: "Sekretariat Jenderal PODSI",
    focus: "Sinkronisasi program kerja organisasi, kalender event, dan arah pembinaan periode berjalan.",
    audience: "Pengurus pusat, pengprov, dan perwakilan bidang organisasi.",
    agenda: [
      "Evaluasi program 2024",
      "Penyusunan agenda kompetisi",
      "Koordinasi pengurus pusat dan daerah",
      "Pengesahan rekomendasi kerja"
    ],
    keyPoints: ["Forum pleno nasional", "Pemaparan KPI tahunan", "Sesi koordinasi bidang dan wilayah"],
    facilities: ["Main hall", "Breakout room", "Media documentation", "Ruang sekretariat"],
    mapQuery: "Jakarta Convention Center"
  },
  {
    id: 4,
    title: "Festival Dayung Rakyat 2025",
    description:
      "Festival olahraga dayung untuk masyarakat umum dengan berbagai kategori dari pemula hingga profesional. Diisi dengan lomba, pameran, dan demo olahraga dayung.",
    startDate: new Date(2025, 8, 5),
    endDate: new Date(2025, 8, 7),
    location: "Danau Toba, Sumatera Utara",
    type: "Festival",
    status: "upcoming",
    contact: "festival@podsi.or.id",
    image:
      "https://images.unsplash.com/photo-1625795893666-a67ceb0b0595?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    participants: 500,
    host: "PODSI Sumatera Utara dan mitra komunitas wisata air",
    focus: "Mendekatkan olahraga dayung kepada masyarakat lewat festival, clinic, dan race terbuka.",
    audience: "Komunitas air, wisatawan, atlet daerah, dan keluarga pengunjung.",
    agenda: [
      "Lomba komunitas dan open race",
      "Klinik pengenalan dayung",
      "Pameran peralatan dan apparel",
      "Pertunjukan budaya dan penutupan"
    ],
    keyPoints: ["Format festival terbuka", "Open race lintas komunitas", "Kolaborasi olahraga dan budaya lokal"],
    facilities: ["Booth komunitas", "Area UMKM", "Venue clinic", "Main stage festival"],
    mapQuery: "Danau Toba Sumatera Utara"
  },
  {
    id: 5,
    title: "Seminar Nasional Olahraga Air",
    description:
      "Seminar yang membahas perkembangan ilmu keolahragaan air terkini, sports science, dan teknologi pelatihan modern untuk cabang olahraga dayung.",
    startDate: new Date(2025, 9, 20),
    endDate: new Date(2025, 9, 21),
    location: "Universitas Negeri Jakarta",
    type: "Seminar",
    status: "upcoming",
    contact: "seminar@podsi.or.id",
    image:
      "https://images.unsplash.com/photo-1501117251959-59533d62881e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    participants: 200,
    host: "PODSI dan Universitas Negeri Jakarta",
    focus: "Pembaruan pengetahuan tentang sports science, nutrisi, recovery, dan teknologi latihan olahraga air.",
    audience: "Akademisi, pelatih, atlet, mahasiswa olahraga, dan praktisi performa.",
    agenda: [
      "Sesi keynotes dan panel",
      "Sports science untuk dayung",
      "Diskusi nutrisi dan pemulihan",
      "Jaringan akademisi dan praktisi"
    ],
    keyPoints: ["Pembicara lintas institusi", "Panel performa atlet air", "Ruang diskusi riset terapan"],
    facilities: ["Auditorium", "Area exhibitor", "Networking lounge", "Ruang sesi paralel"],
    mapQuery: "Universitas Negeri Jakarta"
  }
];

export const scheduleItems: ScheduleItem[] = [
  {
    id: 1,
    title: "Kejurnas Rowing 2025",
    date: new Date(2025, 7, 15),
    endDate: new Date(2025, 7, 18),
    location: "Palembang, Sumatera Selatan",
    type: "Nasional",
    status: "upcoming",
    discipline: "Rowing",
    level: "Kejurnas"
  },
  {
    id: 2,
    title: "PON 2025 Cabor Dayung",
    date: new Date(2025, 8, 10),
    endDate: new Date(2025, 8, 14),
    location: "Banda Aceh, Aceh",
    type: "Nasional",
    status: "upcoming",
    discipline: "Multi Cabor",
    level: "PON"
  },
  {
    id: 3,
    title: "Asian Rowing Championship 2025",
    date: new Date(2025, 9, 5),
    endDate: new Date(2025, 9, 8),
    location: "Pattaya, Thailand",
    type: "Internasional",
    status: "upcoming",
    discipline: "Rowing",
    level: "Championship"
  },
  {
    id: 4,
    title: "Kejurnas Dragon Boat 2025",
    date: new Date(2025, 6, 20),
    endDate: new Date(2025, 6, 22),
    location: "Surabaya, Jawa Timur",
    type: "Nasional",
    status: "selesai",
    discipline: "Dragon Boat",
    level: "Kejurnas"
  }
];

export const athleteItems: AthleteItem[] = [
  {
    id: 1,
    name: "Budi Santoso",
    nickname: "Budi",
    sport: "Rowing",
    province: "Jawa Barat",
    club: "Klub Dayung Saguling",
    image: atlet6,
    role: "Single Sculls Specialist",
    placeOfBirth: "Bandung",
    dateOfBirth: "14 Februari 1999",
    age: 27,
    heightCm: 182,
    weightKg: 78,
    coach: "Rahmat Hidayat",
    trainingBase: "Waduk Saguling, Jawa Barat",
    medals: 5,
    medalsBreakdown: {
      gold: 3,
      silver: 1,
      bronze: 1
    },
    bio: "Atlet rowing spesialis nomor single sculls dengan pengalaman kompetisi internasional dan konsistensi kuat di kejuaraan nasional.",
    achievements: [
      "Emas SEA Games 2025 Single Sculls",
      "Juara umum Rowing Kejurnas 2024",
      "Best split time pelatnas 2025"
    ],
    profileSpecs: [
      "Nomor utama: Single Sculls",
      "Tangan dominan: Kanan",
      "Fokus latihan: Power endurance dan race pacing"
    ],
    stats: {
      starts: 28,
      podiums: 17,
      nationalTitles: 6
    },
    personalBest: [
      "2000m single sculls: 6:48.20",
      "1000m ergometer test: 3:01.10"
    ],
    history: [
      { year: "2021", label: "Debut nasional senior", detail: "Mulai masuk radar tim nasional setelah performa stabil di kejuaraan antarprovinsi." },
      { year: "2023", label: "Juara Kejurnas", detail: "Menjadi juara nasional dan mencatat split time terbaik pada final single sculls." },
      { year: "2025", label: "Emas SEA Games", detail: "Membawa Indonesia meraih emas lewat nomor single sculls putra." }
    ],
    personalBestResults: [
      { event: "Men's Single Sculls 2000m", result: "6:48.20", medal: "Emas", age: "26", competition: "SEA Games 2025", location: "Thailand", date: "14/05/2025" },
      { event: "Ergometer 1000m", result: "3:01.10", medal: "-", age: "25", competition: "Pelatnas Time Trial", location: "Jakarta", date: "18/11/2024" }
    ],
    previousResults: [
      { rank: "1", event: "Single Sculls", result: "6:48.20", points: "920", stage: "Final", age: "26", competition: "SEA Games 2025", location: "Thailand", date: "14/05/2025" },
      { rank: "1", event: "Single Sculls", result: "6:51.14", points: "900", stage: "Final", age: "25", competition: "Kejurnas Rowing 2024", location: "Palembang", date: "09/08/2024" },
      { rank: "2", event: "Double Sculls", result: "6:22.77", points: "860", stage: "Final", age: "24", competition: "Asian Rowing Cup 2023", location: "Pattaya", date: "22/10/2023" }
    ]
  },
  {
    id: 2,
    name: "Sari Dewi",
    nickname: "Sari",
    sport: "Canoe Flatwater",
    province: "DKI Jakarta",
    club: "Klub Dayung Senayan",
    image: atlet1,
    role: "Sprint Canoe Athlete",
    placeOfBirth: "Jakarta",
    dateOfBirth: "2 Juli 2001",
    age: 24,
    heightCm: 168,
    weightKg: 58,
    coach: "Laras Pramesti",
    trainingBase: "Pusat Pelatnas Dayung, Sunter",
    medals: 7,
    medalsBreakdown: {
      gold: 4,
      silver: 2,
      bronze: 1
    },
    bio: "Atlet canoe flatwater yang dikenal lewat akselerasi akhir kuat dan rekor nasional di nomor 500 meter putri.",
    achievements: [
      "Rekor nasional Canoe Flatwater 500m",
      "Emas Kejurnas 2025",
      "Atlet terbaik putri PODSI 2025"
    ],
    profileSpecs: [
      "Nomor utama: C1 500m",
      "Gaya balap: Sprint finish agresif",
      "Basis latihan: Danau Sunter dan pusat pelatnas"
    ],
    stats: {
      starts: 31,
      podiums: 22,
      nationalTitles: 8
    },
    personalBest: [
      "500m canoe: 1:54.82",
      "1000m canoe: 4:08.14"
    ],
    history: [
      { year: "2020", label: "Masuk pelatnas muda", detail: "Dipanggil ke program pengembangan nasional setelah mendominasi nomor junior." },
      { year: "2024", label: "Finalis Asia", detail: "Mencapai final di event regional dan mengukuhkan diri sebagai atlet utama nomor 500 meter." },
      { year: "2025", label: "Pecah rekor nasional", detail: "Membukukan waktu terbaik baru dan meraih emas Kejurnas." }
    ],
    personalBestResults: [
      { event: "Women's C1 500m", result: "1:54.82", medal: "Emas", age: "24", competition: "Kejurnas 2025", location: "Jatiluhur", date: "28/04/2025" },
      { event: "Women's C1 1000m", result: "4:08.14", medal: "Perak", age: "23", competition: "Asian Canoe Series", location: "Bangkok", date: "07/09/2024" }
    ],
    previousResults: [
      { rank: "1", event: "C1 500m", result: "1:54.82", points: "940", stage: "Final", age: "24", competition: "Kejurnas 2025", location: "Jatiluhur", date: "28/04/2025" },
      { rank: "2", event: "C1 1000m", result: "4:08.14", points: "880", stage: "Final", age: "23", competition: "Asian Canoe Series", location: "Bangkok", date: "07/09/2024" },
      { rank: "3", event: "C1 200m", result: "47.90", points: "810", stage: "Final", age: "22", competition: "SEA Canoe Open", location: "Manila", date: "12/06/2023" }
    ]
  },
  {
    id: 3,
    name: "Ahmad Fauzi",
    nickname: "Fauzi",
    sport: "Dragon Boat",
    province: "Jawa Tengah",
    club: "Klub Dayung Rawa Pening",
    image: atlet3,
    role: "Paddle Lead",
    placeOfBirth: "Semarang",
    dateOfBirth: "21 November 1998",
    age: 27,
    heightCm: 180,
    weightKg: 80,
    coach: "Dimas Ardana",
    trainingBase: "Rawa Pening Water Sport Center",
    medals: 3,
    medalsBreakdown: {
      gold: 1,
      silver: 1,
      bronze: 1
    },
    bio: "Paddle lead tim dragon boat yang menonjol pada nomor sprint dan terkenal dengan ritme tim yang presisi.",
    achievements: [
      "Perak Asian club regatta",
      "Emas Kejurnas Dragon Boat 2024",
      "Kapten tim Jawa Tengah"
    ],
    profileSpecs: [
      "Peran: Paddle lead",
      "Nomor utama: Dragon Boat 200m",
      "Kekuatan utama: Sinkronisasi tim dan start cepat"
    ],
    stats: {
      starts: 19,
      podiums: 11,
      nationalTitles: 4
    },
    personalBest: [
      "200m dragon boat: 48.10",
      "500m dragon boat: 2:08.30"
    ],
    history: [
      { year: "2019", label: "Naik ke tim provinsi", detail: "Dipromosikan dari klub menuju tim utama Jawa Tengah untuk nomor sprint." },
      { year: "2024", label: "Juara nasional", detail: "Memimpin tim dragon boat meraih emas di Kejurnas dan membentuk identitas race tim." },
      { year: "2025", label: "Kapten kontingen", detail: "Diberi mandat sebagai pemimpin lapangan dalam agenda nasional utama." }
    ],
    personalBestResults: [
      { event: "Open Dragon Boat 200m", result: "48.10", medal: "Emas", age: "26", competition: "Kejurnas Dragon Boat 2024", location: "Surabaya", date: "14/07/2024" },
      { event: "Open Dragon Boat 500m", result: "2:08.30", medal: "Perak", age: "25", competition: "Asian Club Regatta", location: "Penang", date: "18/10/2023" }
    ],
    previousResults: [
      { rank: "1", event: "Dragon Boat 200m", result: "48.10", points: "910", stage: "Final", age: "26", competition: "Kejurnas Dragon Boat 2024", location: "Surabaya", date: "14/07/2024" },
      { rank: "2", event: "Dragon Boat 500m", result: "2:08.30", points: "850", stage: "Final", age: "25", competition: "Asian Club Regatta", location: "Penang", date: "18/10/2023" },
      { rank: "4", event: "Dragon Boat 200m", result: "49.02", points: "780", stage: "Heat Total", age: "24", competition: "Festival Perairan Nusantara", location: "Semarang", date: "02/08/2022" }
    ]
  },
  {
    id: 4,
    name: "Rina Kusuma",
    nickname: "Rina",
    sport: "Stand Up Paddle",
    province: "Bali",
    club: "Klub SUP Sanur",
    image: atlet2,
    role: "Distance Race Athlete",
    placeOfBirth: "Denpasar",
    dateOfBirth: "9 September 2000",
    age: 25,
    heightCm: 166,
    weightKg: 55,
    coach: "Made Arimbawa",
    trainingBase: "Sanur High Performance Coast Camp",
    medals: 4,
    medalsBreakdown: {
      gold: 2,
      silver: 1,
      bronze: 1
    },
    bio: "Atlet SUP race dengan kekuatan endurance dan pengalaman tampil di berbagai kompetisi pesisir.",
    achievements: [
      "Juara nasional SUP technical race",
      "Top 5 Asia coastal event",
      "Duta promosi olahraga air Bali"
    ],
    profileSpecs: [
      "Nomor utama: SUP distance race",
      "Karakter: Endurance dan stabilitas ombak",
      "Basis latihan: Sanur dan Nusa Dua"
    ],
    stats: {
      starts: 21,
      podiums: 13,
      nationalTitles: 3
    },
    personalBest: [
      "10km SUP race: 57:44",
      "Sprint SUP 200m: 1:12"
    ],
    history: [
      { year: "2021", label: "Juara regional Bali", detail: "Mulai dikenal lewat dominasi technical race di seri pantai Bali." },
      { year: "2023", label: "Masuk top 5 Asia", detail: "Menorehkan hasil penting di event coastal Asia dan membuka jalur pembinaan lanjut." },
      { year: "2025", label: "Wajah SUP nasional", detail: "Menjadi salah satu atlet paling aktif untuk promosi dan prestasi SUP Indonesia." }
    ],
    personalBestResults: [
      { event: "SUP Distance 10km", result: "57:44", medal: "Emas", age: "25", competition: "National SUP Race 2025", location: "Sanur", date: "12/03/2025" },
      { event: "SUP Sprint 200m", result: "1:12", medal: "Perunggu", age: "24", competition: "Asia Coastal Open", location: "Bali", date: "20/08/2024" }
    ],
    previousResults: [
      { rank: "1", event: "10km Distance", result: "57:44", points: "905", stage: "Final", age: "25", competition: "National SUP Race 2025", location: "Sanur", date: "12/03/2025" },
      { rank: "5", event: "Technical Race", result: "33:18", points: "720", stage: "Final", age: "24", competition: "Asia Coastal Open", location: "Bali", date: "20/08/2024" },
      { rank: "1", event: "Beach Sprint", result: "1:12", points: "850", stage: "Final", age: "23", competition: "Bali Water Series", location: "Nusa Dua", date: "06/05/2023" }
    ]
  },
  {
    id: 5,
    name: "Dedi Prasetyo",
    nickname: "Dedi",
    sport: "Canoe Slalom",
    province: "Sumatera Utara",
    club: "Klub Dayung Toba",
    image: atlet5,
    role: "K1 Slalom Athlete",
    placeOfBirth: "Balige",
    dateOfBirth: "17 Maret 2003",
    age: 23,
    heightCm: 175,
    weightKg: 67,
    coach: "Irwan Gultom",
    trainingBase: "Danau Toba Rowing Center",
    medals: 2,
    medalsBreakdown: {
      gold: 0,
      silver: 1,
      bronze: 1
    },
    bio: "Atlet muda canoe slalom yang tumbuh dari pusat latihan Sumatera Utara dan fokus pada penguatan teknik gate control.",
    achievements: [
      "Perunggu seleknas slalom 2025",
      "Juara junior Sumatera Cup",
      "Program pengembangan atlet muda PODSI"
    ],
    profileSpecs: [
      "Nomor utama: K1 Slalom",
      "Kekuatan: Gate control dan line choice",
      "Basis latihan: Danau Toba dan arus buatan"
    ],
    stats: {
      starts: 14,
      podiums: 6,
      nationalTitles: 1
    },
    personalBest: [
      "K1 slalom run: 96.40",
      "C1 slalom run: 103.85"
    ],
    history: [
      { year: "2022", label: "Transisi junior ke senior", detail: "Mulai aktif di kelas senior setelah mendominasi event kelompok umur." },
      { year: "2024", label: "Runner-up nasional", detail: "Menjadi salah satu atlet slalom muda paling menjanjikan di skuad nasional." },
      { year: "2025", label: "Seleknas podium", detail: "Masuk podium seleksi nasional dan mengamankan tempat program pengembangan." }
    ],
    personalBestResults: [
      { event: "K1 Slalom", result: "96.40", medal: "Perak", age: "22", competition: "Seleknas Slalom 2025", location: "Toba", date: "18/02/2025" },
      { event: "C1 Slalom", result: "103.85", medal: "Perunggu", age: "21", competition: "National Slalom Test Event", location: "Bandung", date: "11/11/2024" }
    ],
    previousResults: [
      { rank: "2", event: "K1 Slalom", result: "96.40", points: "840", stage: "Final", age: "22", competition: "Seleknas Slalom 2025", location: "Toba", date: "18/02/2025" },
      { rank: "3", event: "C1 Slalom", result: "103.85", points: "790", stage: "Final", age: "21", competition: "National Slalom Test Event", location: "Bandung", date: "11/11/2024" },
      { rank: "1", event: "K1 Junior", result: "99.80", points: "810", stage: "Final", age: "20", competition: "Sumatera Cup", location: "Medan", date: "09/07/2023" }
    ]
  },
  {
    id: 6,
    name: "Maya Rahma",
    nickname: "Maya",
    sport: "Rowing",
    province: "Jawa Timur",
    club: "Klub Dayung Surabaya",
    image: atlet4,
    role: "Double Sculls Athlete",
    placeOfBirth: "Surabaya",
    dateOfBirth: "28 Januari 2002",
    age: 24,
    heightCm: 170,
    weightKg: 60,
    coach: "Nadia Putri",
    trainingBase: "Surabaya Rowing Development Center",
    medals: 3,
    medalsBreakdown: {
      gold: 1,
      silver: 1,
      bronze: 1
    },
    bio: "Atlet rowing putri dengan karakter bertanding agresif dan disiplin tinggi pada sesi latihan teknik.",
    achievements: [
      "Emas nomor double sculls nasional",
      "Peringkat 4 kejuaraan Asia U23",
      "Most improved athlete 2025"
    ],
    profileSpecs: [
      "Nomor utama: Double Sculls",
      "Gaya bertanding: High stroke rate",
      "Program fokus: Teknik finish dan consistency split"
    ],
    stats: {
      starts: 18,
      podiums: 10,
      nationalTitles: 2
    },
    personalBest: [
      "2000m double sculls: 7:03.12",
      "500m test piece: 1:36.44"
    ],
    history: [
      { year: "2021", label: "Masuk tim provinsi", detail: "Mulai tampil di kalender nasional melalui nomor beregu putri." },
      { year: "2024", label: "Final internasional U23", detail: "Membuka pengalaman internasional dan memperbaiki performa di nomor sculls." },
      { year: "2025", label: "Naik ke elite nasional", detail: "Konsisten podium dan masuk rotasi prioritas pembinaan pusat." }
    ],
    personalBestResults: [
      { event: "Women's Double Sculls 2000m", result: "7:03.12", medal: "Emas", age: "24", competition: "Kejurnas 2025", location: "Jatiluhur", date: "03/05/2025" },
      { event: "500m Test Piece", result: "1:36.44", medal: "-", age: "23", competition: "Pelatnas Evaluation", location: "Surabaya", date: "17/12/2024" }
    ],
    previousResults: [
      { rank: "1", event: "Double Sculls", result: "7:03.12", points: "900", stage: "Final", age: "24", competition: "Kejurnas 2025", location: "Jatiluhur", date: "03/05/2025" },
      { rank: "4", event: "Double Sculls", result: "7:09.81", points: "760", stage: "Final", age: "23", competition: "Asian U23 Championship", location: "Tokyo", date: "10/09/2024" },
      { rank: "2", event: "Quad Sculls", result: "6:39.54", points: "830", stage: "Final", age: "22", competition: "National Games Trial", location: "Surabaya", date: "18/06/2023" }
    ]
  }
];

export const resultItems: ResultItem[] = [
  {
    id: 1,
    eventName: "Kejurnas Rowing 2024",
    category: "Nasional",
    competitionClass: "Kejurnas",
    year: 2024,
    location: "Palembang",
    sport: "Rowing",
    documentLabel: "Unduh hasil resmi",
    standings: [
      { rank: "1", contingent: "Jawa Barat", medal: "6 Emas", notes: "Budi Santoso unggul di single sculls" },
      { rank: "2", contingent: "Sumatera Selatan", medal: "4 Emas", notes: "Kuat di nomor beregu" },
      { rank: "3", contingent: "DKI Jakarta", medal: "3 Emas", notes: "Stabil di nomor putri" }
    ]
  },
  {
    id: 2,
    eventName: "SEA Games 2025 Dayung",
    category: "Internasional",
    competitionClass: "Asian Games & Kejuaraan Asia",
    year: 2025,
    location: "Thailand",
    sport: "Multi Cabor",
    documentLabel: "Unduh rekap medali",
    standings: [
      { rank: "1", contingent: "Indonesia", medal: "3 Emas", notes: "Konsisten di rowing dan canoe" },
      { rank: "2", contingent: "Thailand", medal: "2 Emas", notes: "Dominan di perairan tenang" },
      { rank: "3", contingent: "Vietnam", medal: "1 Emas", notes: "Kuat pada nomor sprint" }
    ]
  }
];

export const galleryItems: GalleryItem[] = [
  {
    id: 1,
    title: "Final rowing di Waduk Jatiluhur",
    category: "Kejurnas",
    date: new Date(2025, 6, 24),
    image:
      "https://images.unsplash.com/photo-1652017771620-94e53c9edd94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    caption: "Final utama Kejurnas memperlihatkan duel ketat antarprovinsi dengan lintasan air tenang yang padat penonton."
  },
  {
    id: 2,
    title: "Latihan canoe flatwater nasional",
    category: "Pelatnas",
    date: new Date(2025, 4, 10),
    image:
      "https://images.unsplash.com/photo-1771616555335-a83c5b2fe682?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    caption: "Sesi latihan pelatnas canoe flatwater dengan fokus efisiensi stroke dan kontrol ritme jelang event Asia."
  },
  {
    id: 3,
    title: "Dragon boat race festival",
    category: "Dragon Boat",
    date: new Date(2025, 3, 8),
    image:
      "https://images.unsplash.com/photo-1590330813083-fc22d4b6a48c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    caption: "Atmosfer dragon boat selalu hidup karena menggabungkan kekuatan tim, ritme, dan energi penonton."
  },
  {
    id: 4,
    title: "Sesi SUP race di pesisir Sanur",
    category: "Stand Up Paddle",
    date: new Date(2025, 3, 15),
    image:
      "https://images.unsplash.com/photo-1625795893666-a67ceb0b0595?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    caption: "SUP race di Sanur menonjolkan karakter pesisir Indonesia yang dinamis dan sangat cocok untuk technical race."
  },
  {
    id: 5,
    title: "Kontingen Indonesia di multi event Asia",
    category: "Internasional",
    date: new Date(2025, 4, 15),
    image:
      "https://images.unsplash.com/photo-1633614027197-44f01c3ba7c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    caption: "Kontingen Indonesia tampil solid di multi-event Asia dengan rotasi atlet yang semakin merata di banyak nomor."
  },
  {
    id: 6,
    title: "Seminar teknik dan pembinaan pelatih",
    category: "Pembinaan",
    date: new Date(2025, 4, 16),
    image:
      "https://images.unsplash.com/photo-1767987324591-f09673146115?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    caption: "Kelas pembinaan pelatih jadi ruang berbagi metode latihan dan evaluasi performa antarwilayah."
  }
];

export const liveItems: LiveItem[] = [
  {
    id: 1,
    title: "Live: Kejuaraan Nasional Dayung 2025",
    date: new Date(2025, 6, 24),
    description: "Siaran langsung race final dan seremoni penghargaan dari Waduk Jatiluhur.",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    thumbnail:
      "https://images.unsplash.com/photo-1652017771620-94e53c9edd94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    isLive: true
  },
  {
    id: 2,
    title: "Siaran Langsung Kejurnas Rowing 2024",
    date: new Date(2024, 6, 18),
    description: "Arsip siaran final rowing nasional dengan liputan lengkap nomor putra dan putri.",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    thumbnail:
      "https://images.unsplash.com/photo-1501117251959-59533d62881e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    isLive: false
  },
  {
    id: 3,
    title: "Live: Pelatihan Pelatih Nasional PODSI",
    date: new Date(2025, 4, 16),
    description: "Dokumentasi sesi kelas dan workshop pembinaan pelatih tingkat nasional.",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    thumbnail:
      "https://images.unsplash.com/photo-1767987324591-f09673146115?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    isLive: false
  }
];

export const directoryItems: DirectoryItem[] = [
  {
    id: 1,
    name: "Waduk Jatiluhur",
    type: "Tempat Wisata",
    province: "Jawa Barat",
    city: "Purwakarta",
    image:
      "https://images.unsplash.com/photo-1652017771620-94e53c9edd94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    contact: "+62 812 9000 1001",
    description: "Lokasi favorit untuk kompetisi nasional dan latihan air tenang dengan area yang luas.",
    specialties: ["Rowing", "Wisata Air", "Event Nasional"],
    mapQuery: "Waduk Jatiluhur Purwakarta",
    mapsLat: -6.5355,
    mapsLng: 107.4052,
    hours: "06.00 - 18.00 WIB"
  },
  {
    id: 2,
    name: "Danau Toba Rowing Center",
    type: "Klub Dayung",
    province: "Sumatera Utara",
    city: "Balige",
    image:
      "https://images.unsplash.com/photo-1625795893666-a67ceb0b0595?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    contact: "+62 813 9000 1002",
    description: "Pusat latihan dan pembinaan atlet muda di kawasan Danau Toba dengan fokus rowing dan slalom.",
    specialties: ["Pembinaan Junior", "Rowing", "Canoe Slalom"],
    mapQuery: "Danau Toba Rowing Center Balige",
    mapsLat: 2.3319,
    mapsLng: 99.0625,
    hours: "08.00 - 17.00 WIB"
  },
  {
    id: 3,
    name: "Rawa Pening Water Sport",
    type: "Tempat Wisata",
    province: "Jawa Tengah",
    city: "Semarang",
    image:
      "https://images.unsplash.com/photo-1590330813083-fc22d4b6a48c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    contact: "+62 814 9000 1003",
    description: "Kawasan olahraga air yang aktif untuk event komunitas dan pengenalan dragon boat.",
    specialties: ["Dragon Boat", "Community Event"],
    mapQuery: "Rawa Pening Semarang",
    mapsLat: -7.2657,
    mapsLng: 110.4989,
    hours: "07.00 - 17.30 WIB"
  },
  {
    id: 4,
    name: "Toko Alat Dayung Nusantara",
    type: "Penjual Alat",
    province: "DKI Jakarta",
    city: "Jakarta",
    image:
      "https://images.unsplash.com/photo-1501117251959-59533d62881e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    contact: "+62 815 9000 1004",
    description: "Menyediakan oar, boat component, life vest, hingga perlengkapan pendukung latihan.",
    specialties: ["Oar", "Perlengkapan Klub", "Boat Component"],
    mapQuery: "Toko Alat Dayung Nusantara Jakarta",
    mapsLat: -6.2615,
    mapsLng: 106.8106,
    hours: "09.00 - 18.00 WIB"
  },
  {
    id: 5,
    name: "Sanur SUP Center",
    type: "Klub Dayung",
    province: "Bali",
    city: "Denpasar",
    image:
      "https://images.unsplash.com/photo-1625795893666-a67ceb0b0595?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    contact: "+62 816 9000 1005",
    description: "Klub dan pusat wisata olahraga Stand Up Paddle yang aktif mengadakan clinic dan race.",
    specialties: ["Stand Up Paddle", "Wisata", "Race Clinic"],
    mapQuery: "Sanur SUP Center Denpasar",
    mapsLat: -8.7074,
    mapsLng: 115.2625,
    hours: "06.30 - 18.30 WITA"
  },
  {
    id: 6,
    name: "Indo Rowing Equipment",
    type: "Penjual Alat",
    province: "Jawa Barat",
    city: "Bandung",
    image:
      "https://images.unsplash.com/photo-1771616555335-a83c5b2fe682?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    contact: "+62 817 9000 1006",
    description: "Distributor alat latihan ergometer, apparel teknis, dan aksesori pendukung pembinaan atlet.",
    specialties: ["Ergometer", "Apparel", "Support Training"],
    mapQuery: "Indo Rowing Equipment Bandung",
    mapsLat: -6.9175,
    mapsLng: 107.6191,
    hours: "09.00 - 17.00 WIB"
  }
];

export const sponsors = [
  "KOI",
  "Kemenpora",
  "KONI",
  "KORMI",
  "Jasa Marga",
  "Jasa Tirta II",
  "Pelindo"
];

export const officialContact = {
  address:
    "Jl. Gerbang Pemuda No.3, Gelora, Kecamatan Tanah Abang, Kota Jakarta Pusat, DKI Jakarta 10270",
  phone: "+62 21 1234 5678",
  email: "info@podsi.or.id",
  mapQuery: "Gelora Bung Karno Gate 3 Jakarta",
  mapsLat: -6.2186,
  mapsLng: 106.8017
};
