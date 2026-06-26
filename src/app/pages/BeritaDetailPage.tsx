import { Link, useParams } from "react-router";
import { ArrowLeft, Clock, Share2, Tag, User } from "lucide-react";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import { PageHeader } from "../components/PageHeader";
import { newsItems } from "../data/siteData";

export function BeritaDetailPage() {
  const { slug } = useParams();
  const article = newsItems.find((item) => item.slug === slug) ?? newsItems[0];

  const related = newsItems
    .filter((item) => item.slug !== article.slug)
    .sort((a, b) => {
      const sharedTags = b.tags.filter((tag) => article.tags.includes(tag)).length - a.tags.filter((tag) => article.tags.includes(tag)).length;
      if (sharedTags !== 0) return sharedTags;
      if (a.category === article.category && b.category !== article.category) return -1;
      if (b.category === article.category && a.category !== article.category) return 1;
      return b.date.getTime() - a.date.getTime();
    })
    .slice(0, 3);

  return (
    <div className="flex flex-col w-full">
      <PageHeader
        title={article.title}
        breadcrumbs={[{ label: "Berita", path: "/berita" }, { label: article.category }]}
        backgroundImage={article.image}
      />

      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <article className="lg:col-span-2 rounded-[28px] bg-white p-8 border border-slate-100 shadow-xl shadow-slate-200/50">
              <div className="aspect-video rounded-2xl overflow-hidden mb-8 shadow-lg">
                <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
              </div>

              <div className="flex flex-wrap items-center gap-4 mb-8 pb-6 border-b border-slate-200">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <Clock className="w-4 h-4 text-[#D4AF37]" />
                  {format(article.date, "dd MMMM yyyy", { locale: id })}
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <User className="w-4 h-4 text-[#D4AF37]" />
                  {article.author}
                </div>
                <span className="px-3 py-1 bg-[#1B2E5E] text-white text-xs font-bold uppercase tracking-wider rounded-md">{article.category}</span>
                <span className="px-3 py-1 bg-[#D4AF37]/20 text-[#8d6b11] text-xs font-bold uppercase tracking-wider rounded-md border border-[#D4AF37]/30">
                  {article.mainCategory}
                </span>
              </div>

              <div className="space-y-6">
                {article.content.map((para) => (
                  <p key={para} className="text-slate-700 leading-relaxed text-[16px]">{para}</p>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 mt-8 pt-8 border-t border-slate-200">
                <span className="text-sm font-bold text-slate-700 mr-2">Tags:</span>
                {article.tags.map((tag) => (
                  <span key={tag} className="inline-flex items-center gap-1 px-3 py-1.5 bg-slate-100 text-slate-600 text-xs rounded-full font-medium">
                    <Tag className="w-3 h-3" /> {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4 mt-6 pt-6 border-t border-slate-200">
                <span className="text-sm font-bold text-slate-700 flex items-center gap-2">
                  <Share2 className="w-4 h-4" /> Bagikan:
                </span>
                <div className="flex gap-2 flex-wrap">
                  {["Facebook", "Twitter", "WhatsApp"].map((social) => (
                    <button key={social} className="px-4 py-2 bg-slate-100 hover:bg-[#1B2E5E] hover:text-white text-slate-600 text-xs font-bold uppercase tracking-wider rounded-lg transition-colors">
                      {social}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-10">
                <Link to="/berita" className="inline-flex items-center gap-2 text-[#1B2E5E] font-bold uppercase tracking-wider hover:text-[#D4AF37] transition-colors">
                  <ArrowLeft className="w-5 h-5" /> Kembali ke Berita
                </Link>
              </div>
            </article>

            <aside className="space-y-8">
              <div className="rounded-[28px] bg-white p-6 border border-slate-100 shadow-xl shadow-slate-200/50">
                <h3 className="font-['Bebas_Neue'] text-3xl tracking-wider text-[#1B2E5E] mb-6">Berita Terkait</h3>
                <div className="space-y-4">
                  {related.map((news) => (
                    <Link
                      key={news.id}
                      to={`/berita/${news.slug}`}
                      className="flex gap-4 rounded-xl border border-slate-100 bg-slate-50 p-3 transition-all hover:border-[#D4AF37]/30 hover:shadow-lg group"
                    >
                      <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0">
                        <img src={news.image} alt={news.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-xs text-[#D4AF37] font-bold uppercase tracking-wider">{news.category}</span>
                        <h4 className="text-sm font-bold text-slate-800 line-clamp-2 mt-1 group-hover:text-[#1B2E5E] transition-colors">
                          {news.title}
                        </h4>
                        <span className="text-xs text-slate-400 mt-1 block">
                          {format(news.date, "dd MMM yyyy", { locale: id })}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
