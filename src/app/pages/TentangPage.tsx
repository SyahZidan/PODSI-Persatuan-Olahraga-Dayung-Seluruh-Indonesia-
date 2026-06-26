import { useState } from "react";
import { Download, Flag, Landmark, ShieldCheck, Target, Waves, ArrowRight, X, Info } from "lucide-react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "framer-motion";
import { PageHeader } from "../components/PageHeader";
import { SectionHeader } from "../components/SectionHeader";

// Import sport icons
import canoeFlatwaterIcon from "../../../assets/sports/canoe_flatwater.png";
import canoeSlalomIcon from "../../../assets/sports/canoe_slalom.png";
import dragonBoatIcon from "../../../assets/sports/dragon_boat.png";
import rowingV2Icon from "../../../assets/sports/rowing_v2.png";
import standUpPaddleIcon from "../../../assets/sports/stand_up_paddle.png";

const disciplines = [
  {
    id: "rowing",
    name: "Rowing",
    icon: rowingV2Icon,
    image: "https://images.unsplash.com/photo-1544333323-0181b3127814?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    about: "Rowing (Dayung Klasik) adalah cabang olahraga yang menuntut sinkronisasi sempurna dan kekuatan fisik ekstrem. Atlet duduk menghadap ke belakang dan menggunakan satu atau dua dayung (oar) yang terpasang pada rig di sisi perahu. Balapan umumnya dilakukan di lintasan lurus sepanjang 2000 meter.",
    history: "Rowing telah terorganisir dengan baik di Indonesia sejak puluhan tahun lalu melalui komunitas yang berdekatan dengan laut atau danau besar. Kini, rowing menjadi salah satu lumbung medali andalan Indonesia untuk mendulang emas di SEA Games dan Asian Games berkat program pelatnas yang intensif.",
    stats: [
      { label: "Medan", value: "Air Tenang (Flatwater)" },
      { label: "Kapasitas", value: "1, 2, 4, atau 8 Atlet" },
      { label: "Fokus Utama", value: "Endurance & Presisi" }
    ]
  },
  {
    id: "canoe_sprint",
    name: "Canoe Sprint",
    icon: canoeFlatwaterIcon,
    image: "https://images.unsplash.com/photo-1771616555335-a83c5b2fe682?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    about: "Canoe Sprint merupakan perlombaan adu cepat di perairan tenang. Terdapat dua disiplin utama: Canoe (C) di mana atlet berlutut dan mendayung di satu sisi, serta Kayak (K) di mana atlet duduk menggunakan dayung berdaun dua. Jarak perlombaan bervariasi mulai dari 200m hingga 1000m.",
    history: "Cabang ini berkembang pesat di Indonesia pada era 80-an berkat dukungan fasilitas pelatnas di Waduk Jatiluhur. Ketekunan dan pembinaan usia dini membuat atlet Canoe Sprint Indonesia sangat ditakuti di kawasan Asia Tenggara dan mulai diperhitungkan di Asia.",
    stats: [
      { label: "Medan", value: "Air Tenang (Flatwater)" },
      { label: "Tipe Perahu", value: "Canoe (C) & Kayak (K)" },
      { label: "Fokus Utama", value: "Daya Ledak (Power)" }
    ]
  },
  {
    id: "canoe_slalom",
    name: "Canoe Slalom",
    icon: canoeSlalomIcon,
    image: "https://images.unsplash.com/photo-1628120610360-60b5443fa38e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    about: "Salah satu cabang dayung paling ekstrem dan dinamis. Atlet harus bermanuver melewati serangkaian gawang gantung (merah untuk melawan arus, hijau untuk searah arus) di lintasan air deras. Menyentuh atau melewatkan gawang akan memberikan penalti waktu yang krusial.",
    history: "Di Indonesia, Canoe Slalom terbilang lebih baru populer dibandingkan sprint, mengingat kebutuhan akan venue arus deras buatan yang spesifik. Namun dengan pembangunan fasilitas dan potensi sungai alami yang melimpah, atlet slalom muda Indonesia kini mulai menunjukkan tajinya.",
    stats: [
      { label: "Medan", value: "Arus Deras (Whitewater)" },
      { label: "Tingkat Kesulitan", value: "Sangat Tinggi" },
      { label: "Fokus Utama", value: "Agility & Kontrol Ekstrem" }
    ]
  },
  {
    id: "tbr",
    name: "Dragon Boat",
    icon: dragonBoatIcon,
    image: "https://images.unsplash.com/photo-1590330813083-fc22d4b6a48c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    about: "Traditional Boat Race (Perahu Naga) memadukan kultur historis dan olahraga kompetitif elit. Sebuah perahu diisi oleh belasan hingga puluhan pendayung, ditambah juru mudi untuk kemudi dan penabuh drum di ujung depan untuk menjaga ritme dayungan.",
    history: "Balap perahu secara turun-temurun meresap kuat dalam budaya Nusantara (seperti Pacu Jalur di Riau). DNA budaya inilah yang membuat Timnas TBR Indonesia memiliki sejarah prestasi yang sangat luar biasa gemilang, berulang kali sukses mengalahkan negara pelopor Tiongkok di kejuaraan dunia.",
    stats: [
      { label: "Medan", value: "Air Tenang / Danau / Sungai" },
      { label: "Kapasitas", value: "12 - 22 Kru per Perahu" },
      { label: "Fokus Utama", value: "Sinkronisasi & Ritme" }
    ]
  },
  {
    id: "sup",
    name: "Stand Up Paddle",
    icon: standUpPaddleIcon,
    image: "https://images.unsplash.com/photo-1625795893666-a67ceb0b0595?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    about: "Stand Up Paddle (SUP) merupakan persilangan antara selancar dan kano. Atlet berdiri penuh di atas papan apung dan menggunakan dayung panjang berdaun satu untuk bermanuver. Lomba bervariasi dari jarak pendek (sprint), technical race dengan buoy, hingga maraton jarak jauh.",
    history: "Sebagai cabang yang paling muda di bawah naungan PODSI, popularitas SUP meledak dalam 10 tahun terakhir didorong oleh tren pariwisata bahari di Bali dan wilayah pesisir lainnya. Berawal dari komunitas rekreasi, kini SUP dilombakan sebagai nomor medali resmi di Pekan Olahraga Nasional (PON).",
    stats: [
      { label: "Medan", value: "Laut, Danau, Sungai" },
      { label: "Disiplin Lomba", value: "Sprint, Technical, Marathon" },
      { label: "Fokus Utama", value: "Core Balance & Daya Tahan" }
    ]
  }
];

const timeline = [
  { year: "1950-an", text: "Pembinaan olahraga dayung mulai berkembang melalui komunitas dan klub daerah." },
  { year: "1980-an", text: "PODSI memperluas struktur organisasi dan memperkuat kalender kejuaraan nasional." },
  { year: "2000-an", text: "Program pembinaan pelatnas dan peningkatan kualitas event nasional menjadi prioritas utama." },
  { year: "2025+", text: "Digitalisasi informasi, regenerasi atlet, dan ekspansi ekosistem dayung menjadi fokus baru." }
];

const documents = ["AD/ART PODSI", "SK Pengurus 2025-2029", "Peraturan Pertandingan Nasional", "Pedoman Pembinaan Atlet"];

const gallery = [
  "https://images.unsplash.com/photo-1652017771620-94e53c9edd94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  "https://images.unsplash.com/photo-1771616555335-a83c5b2fe682?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  "https://images.unsplash.com/photo-1590330813083-fc22d4b6a48c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
];

export function TentangPage() {
  const [activeDiscipline, setActiveDiscipline] = useState<typeof disciplines[0] | null>(null);

  return (
    <div className="flex flex-col">
      <PageHeader
        title="Tentang PODSI"
        subtitle="Profil organisasi, arah pembinaan, dan ekosistem kerja Persatuan Olahraga Dayung Seluruh Indonesia."
        breadcrumbs={[{ label: "Tentang PODSI" }]}
        backgroundImage="https://images.unsplash.com/photo-1652017771620-94e53c9edd94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
      />

      <section className="bg-slate-50 py-14">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-8">
              <div className="grid gap-3 md:grid-cols-[1.2fr_0.8fr]">
                <div className="overflow-hidden rounded-3xl">
                  <img src={gallery[0]} alt="Kegiatan PODSI" className="h-full min-h-[280px] w-full object-cover" />
                </div>
                <div className="grid gap-3">
                  <img src={gallery[1]} alt="Pelatihan PODSI" className="h-[133px] w-full rounded-3xl object-cover" />
                  <img src={gallery[2]} alt="Komunitas dayung Indonesia" className="h-[133px] w-full rounded-3xl object-cover" />
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-6 md:p-7">
                <SectionHeader
                  label="Organisasi"
                  title="Rumah Besar"
                  titleAccent="Olahraga Dayung"
                  description="PODSI mengoordinasikan pembinaan, kompetisi, dan pengembangan ekosistem dayung nasional dari level daerah hingga internasional."
                />
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="border-l-2 border-[#D4AF37] pl-4">
                    <Landmark className="mb-3 h-6 w-6 text-[#1B2E5E]" />
                    <h3 className="text-base font-bold text-slate-900">Mandat Nasional</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-500">Mengelola arah kompetisi, pembinaan, dan koordinasi cabang olahraga dayung secara nasional.</p>
                  </div>
                  <div className="border-l-2 border-[#D4AF37] pl-4">
                    <Target className="mb-3 h-6 w-6 text-[#1B2E5E]" />
                    <h3 className="text-base font-bold text-slate-900">Visi Prestasi</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-500">Membangun sistem pembinaan yang konsisten agar prestasi Indonesia terus naik di level Asia.</p>
                  </div>
                  <div className="border-l-2 border-[#D4AF37] pl-4">
                    <ShieldCheck className="mb-3 h-6 w-6 text-[#1B2E5E]" />
                    <h3 className="text-base font-bold text-slate-900">Tata Kelola</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-500">Mendorong organisasi yang rapi, terbuka, dan terhubung antara pusat serta daerah.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="rounded-3xl bg-[#112b56] p-6 text-white">
                <h2 className="font-['Bebas_Neue'] text-3xl tracking-wider">Visi & Misi</h2>
                <p className="mt-4 text-sm leading-7 text-slate-300">
                  Menjadi organisasi olahraga dayung yang profesional, kompetitif, dan berkelanjutan untuk melahirkan atlet berprestasi dunia.
                </p>
                <div className="mt-6 space-y-3">
                  {[
                    "Memperkuat pembinaan atlet dan pelatih dari pusat hingga daerah.",
                    "Menyelenggarakan kompetisi berkualitas dan kalender yang tertata.",
                    "Mengembangkan kolaborasi dengan komunitas, sponsor, dan institusi pendidikan."
                  ].map((item) => (
                    <div key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-slate-200">
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#D4AF37]">Struktur Inti</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {["Ketua Umum", "Sekretariat", "Bidang Pembinaan", "Bidang Event & Kompetisi", "Bidang Media", "Bidang Kemitraan"].map((role) => (
                    <div key={role} className="rounded-2xl bg-slate-50 px-4 py-4 text-sm font-medium text-slate-700">
                      {role}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeader
            label="Sejarah"
            title="Lintasan"
            titleAccent="Perkembangan PODSI"
            description="Perjalanan organisasi terus bergerak dari pembinaan komunitas menuju sistem prestasi yang lebih matang."
          />
          <div className="grid gap-5 lg:grid-cols-4">
            {timeline.map((item) => (
              <div key={item.year} className="border-t-2 border-[#D4AF37] pt-4">
                <div className="font-['Bebas_Neue'] text-3xl tracking-wider text-[#1B2E5E]">{item.year}</div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-14">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeader
            label="Cabang Olahraga"
            title="5 Disiplin Utama"
            titleAccent="Dayung Nasional"
            description="Setiap cabang memiliki karakter teknik, budaya latihan, dan jalur prestasi yang berbeda namun satu visi menuju kejuaraan dunia."
          />
          
          <div className="flex flex-wrap justify-center gap-6 mt-10">
            {disciplines.map((discipline) => (
              <button
                key={discipline.id}
                onClick={() => setActiveDiscipline(discipline)}
                className="group relative flex flex-col items-center justify-center gap-3 w-36 h-36 rounded-3xl bg-white border-2 border-slate-100 hover:border-[#D4AF37] shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-2"
              >
                <img 
                  src={discipline.icon} 
                  alt={discipline.name} 
                  className="w-16 h-16 object-contain opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300 drop-shadow-sm" 
                />
                <span className="text-sm font-bold text-slate-600 group-hover:text-[#1B2E5E] text-center leading-tight">
                  {discipline.name}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link 
              to="/atlet" 
              className="inline-flex items-center gap-3 rounded-xl bg-[#1B2E5E] px-8 py-4 text-sm font-bold uppercase tracking-wider text-white transition-all hover:bg-[#D4AF37] hover:text-[#1B2E5E] shadow-lg hover:shadow-xl hover:-translate-y-1"
            >
              Lihat Profil Atlet <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="overflow-hidden rounded-3xl">
              <img
                src="https://images.unsplash.com/photo-1707808438962-268f5f384ba2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200"
                alt="Tim PODSI"
                className="h-full min-h-[320px] w-full object-cover"
              />
            </div>

            <div className="rounded-3xl bg-[#112b56] p-6 text-white">
              <div className="flex items-center gap-3">
                <Flag className="h-6 w-6 text-[#D4AF37]" />
                <h2 className="font-['Bebas_Neue'] text-3xl tracking-wider">Dokumen Resmi</h2>
              </div>
              <div className="mt-6 space-y-3">
                {documents.map((doc) => (
                  <button
                    key={doc}
                    className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-left text-sm font-medium text-slate-200 transition-colors hover:bg-white/10"
                  >
                    <span>{doc}</span>
                    <Download className="h-4 w-4 text-[#D4AF37]" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detail Modal */}
      <AnimatePresence>
        {activeDiscipline && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setActiveDiscipline(null)}
              className="absolute inset-0 bg-[#1B2E5E]/90 backdrop-blur-md"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[90vh]"
            >
              <button 
                onClick={() => setActiveDiscipline(null)}
                className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-red-500 rounded-full text-white transition-colors z-20 backdrop-blur-md"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="relative h-56 sm:h-72 w-full bg-slate-100 shrink-0">
                <img src={activeDiscipline.image} alt={activeDiscipline.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6 md:left-8 right-6 flex items-end gap-5">
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 shrink-0 shadow-lg p-3">
                    <img src={activeDiscipline.icon} alt="Icon" className="w-full h-full object-contain filter brightness-0 invert opacity-90" />
                  </div>
                  <div className="pb-1">
                    <h3 className="font-['Bebas_Neue'] text-4xl md:text-5xl text-white tracking-wider drop-shadow-md leading-none">{activeDiscipline.name}</h3>
                  </div>
                </div>
              </div>
              
              <div className="p-6 md:p-8 overflow-y-auto">
                <div className="grid md:grid-cols-[1.8fr_1.2fr] gap-8 md:gap-12">
                  <div className="space-y-6">
                    <div>
                      <h4 className="flex items-center gap-2 font-bold text-[#1B2E5E] text-lg mb-3">
                        <Info className="w-5 h-5 text-[#D4AF37]" /> Tentang {activeDiscipline.name}
                      </h4>
                      <p className="text-slate-600 leading-relaxed text-sm md:text-base text-justify">
                        {activeDiscipline.about}
                      </p>
                    </div>
                    <div>
                      <h4 className="flex items-center gap-2 font-bold text-[#1B2E5E] text-lg mb-3">
                        <Landmark className="w-5 h-5 text-[#D4AF37]" /> Jejak di Indonesia
                      </h4>
                      <p className="text-slate-600 leading-relaxed text-sm md:text-base text-justify">
                        {activeDiscipline.history}
                      </p>
                    </div>
                  </div>

                  <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 h-fit shadow-sm">
                    <h4 className="font-['Bebas_Neue'] tracking-widest text-[#1B2E5E] text-2xl mb-4 border-b border-slate-200 pb-2">Karakteristik</h4>
                    <ul className="space-y-4">
                      {activeDiscipline.stats.map((stat, i) => (
                        <li key={i} className="flex flex-col gap-1">
                          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider flex items-center gap-1.5">
                            <Target className="w-3 h-3 text-[#D4AF37]" /> {stat.label}
                          </span>
                          <span className="text-sm font-semibold text-slate-800">{stat.value}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div className="mt-8 pt-6 border-t border-slate-100 flex justify-end shrink-0">
                  <Link 
                    to="/atlet" 
                    onClick={() => setActiveDiscipline(null)}
                    className="inline-flex items-center gap-2 text-sm font-bold text-white bg-[#1B2E5E] px-6 py-3 rounded-lg hover:bg-[#D4AF37] hover:text-[#1B2E5E] transition-all uppercase tracking-widest shadow-md hover:-translate-y-0.5"
                  >
                    Mengenal Atlet {activeDiscipline.name} <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
