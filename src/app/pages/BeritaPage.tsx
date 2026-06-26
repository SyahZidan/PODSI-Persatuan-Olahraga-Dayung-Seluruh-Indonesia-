import { useMemo, useState } from "react";
import { Link } from "react-router";
import { ArrowRight, Clock, Search, Tag } from "lucide-react";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import { PageHeader } from "../components/PageHeader";
import { newsItems } from "../data/siteData";

const mainCategories = ["Semua", "Nasional", "Internasional"] as const;
const subCategories = ["Semua", "Event Lomba", "Umum", "Organisasi", "Pembinaan", "Prestasi", "PODSI Provinsi"] as const;

export function BeritaPage() {
  const [activeMain, setActiveMain] = useState<(typeof mainCategories)[number]>("Semua");
  const [activeSub, setActiveSub] = useState<(typeof subCategories)[number]>("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(
    () =>
      newsItems.filter((news) => {
        const matchMain = activeMain === "Semua" || news.mainCategory === activeMain;
        const matchSub = activeSub === "Semua" || news.category === activeSub;
        const matchSearch =
          searchQuery === "" ||
          news.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          news.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
        return matchMain && matchSub && matchSearch;
      }),
    [activeMain, activeSub, searchQuery]
  );

  return (
    <div className="flex flex-col w-full">
      <PageHeader
        title="Berita & Informasi"
        subtitle="Portal berita terkini seputar olahraga dayung Indonesia dari tingkat nasional hingga internasional."
        breadcrumbs={[{ label: "Berita" }]}
        backgroundImage="https://images.unsplash.com/photo-1652017771620-94e53c9edd94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080"
      />

      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mb-8">
            <div className="relative max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Cari berita..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 focus:border-[#D4AF37] transition-all"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {mainCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveMain(cat);
                  setActiveSub("Semua");
                }}
                className={`px-5 py-2.5 rounded-lg text-sm font-bold uppercase tracking-wider transition-all duration-200 ${
                  activeMain === cat ? "bg-[#1B2E5E] text-white shadow-lg shadow-[#1B2E5E]/20" : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 mb-10">
            {subCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveSub(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                  activeSub === cat ? "bg-[#D4AF37] text-[#1B2E5E]" : "bg-white text-slate-500 hover:text-[#1B2E5E] border border-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <p className="text-sm text-slate-500 mb-6 font-medium">
            Menampilkan <span className="text-[#1B2E5E] font-bold">{filtered.length}</span> berita
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((news) => (
              <article key={news.id} className="group flex flex-col bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 border border-slate-100">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img src={news.image} alt={news.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-4 left-4 flex gap-2 flex-wrap">
                    <span className="px-3 py-1 bg-[#1B2E5E] text-white text-xs font-bold uppercase tracking-wider rounded-md">{news.category}</span>
                    <span className="px-3 py-1 bg-[#D4AF37] text-[#1B2E5E] text-xs font-bold uppercase tracking-wider rounded-md">{news.mainCategory}</span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <span className="text-slate-400 text-sm font-medium mb-3 flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    {format(news.date, "dd MMMM yyyy", { locale: id })}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 leading-snug mb-3 group-hover:text-[#1B2E5E] transition-colors line-clamp-2">
                    <Link to={`/berita/${news.slug}`}>{news.title}</Link>
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed mb-4 line-clamp-3">{news.excerpt}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {news.tags.map((tag) => (
                      <span key={tag} className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-100 text-slate-500 text-xs rounded-full font-medium">
                        <Tag className="w-3 h-3" /> {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto">
                    <Link to={`/berita/${news.slug}`} className="inline-flex items-center gap-2 text-[#D4AF37] font-bold text-sm uppercase tracking-wide group-hover:gap-3 transition-all">
                      Baca Artikel <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-6">
                <Search className="w-8 h-8 text-slate-300" />
              </div>
              <h3 className="text-xl font-bold text-slate-700 mb-2">Tidak Ada Berita Ditemukan</h3>
              <p className="text-slate-500">Coba ubah filter atau kata kunci pencarian Anda.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
