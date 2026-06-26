import { Link } from "react-router";
import { ArrowRight, Calendar, MapPin, Clock } from "lucide-react";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import { eventItems, newsItems } from "../data/siteData";

const featuredNews = newsItems.slice(0, 3);
const upcomingEvent = eventItems.find((item) => item.status === "upcoming") ?? eventItems[0];

export function NewsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Latest News */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-10">
              <div className="space-y-2">
                <span className="text-[#D4AF37] font-bold uppercase tracking-widest text-sm flex items-center gap-2">
                  <div className="w-8 h-0.5 bg-[#D4AF37]" /> Update PODSI
                </span>
                <h2 className="font-['Bebas_Neue'] text-4xl md:text-5xl tracking-wider text-[#1B2E5E]">Berita Terbaru</h2>
              </div>
              <Link 
                to="/berita"
                className="hidden md:flex items-center gap-2 text-[#1B2E5E] font-bold uppercase tracking-wide hover:text-[#D4AF37] transition-colors text-sm border-b-2 border-transparent hover:border-[#D4AF37] pb-1"
              >
                Lihat Semua Berita <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredNews.map((news) => (
                <div key={news.id} className="group flex flex-col bg-slate-50 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 border border-slate-100">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img 
                      src={news.image} 
                      alt={news.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out" 
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-[#1B2E5E] text-white text-xs font-bold uppercase tracking-wider rounded-md shadow-sm">
                        {news.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <span className="text-slate-500 text-sm font-medium mb-3 flex items-center gap-1.5">
                      <Clock className="w-4 h-4" />
                      {format(news.date, "dd MMMM yyyy", { locale: id })}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 leading-snug mb-4 group-hover:text-[#1B2E5E] transition-colors">
                      <Link to={`/berita/${news.slug}`}>
                        {news.title}
                      </Link>
                    </h3>
                    <div className="mt-auto">
                      <Link 
                        to={`/berita/${news.slug}`}
                        className="inline-flex items-center gap-2 text-[#D4AF37] font-bold text-sm uppercase tracking-wide group-hover:gap-3 transition-all"
                      >
                        Baca Artikel <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-8 text-center md:hidden">
              <Link 
                to="/berita"
                className="inline-flex items-center justify-center gap-2 w-full px-6 py-3 bg-slate-100 text-[#1B2E5E] font-bold uppercase tracking-wide rounded-lg hover:bg-slate-200 transition-colors"
              >
                Lihat Semua Berita <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Sidebar: Upcoming Event */}
          <div className="w-full lg:w-80 xl:w-96 flex flex-col">
            <div className="mb-10 lg:mb-8 space-y-2">
              <span className="text-[#D4AF37] font-bold uppercase tracking-widest text-sm flex items-center gap-2">
                <div className="w-8 h-0.5 bg-[#D4AF37]" /> Highlight
              </span>
              <h2 className="font-['Bebas_Neue'] text-4xl md:text-5xl tracking-wider text-[#1B2E5E]">Event Selanjutnya</h2>
            </div>

            <div className="bg-[#1B2E5E] rounded-2xl p-8 text-white relative overflow-hidden flex-grow shadow-2xl flex flex-col justify-center">
              <div className="absolute top-0 right-0 p-6 opacity-10">
                <svg width="120" height="120" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3z" />
                </svg>
              </div>
              
              <div className="relative z-10">
                <span className="inline-block px-3 py-1 bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/50 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                  {upcomingEvent.type}
                </span>
                
                <h3 className="text-3xl font-['Bebas_Neue'] tracking-wider leading-none mb-6">
                  {upcomingEvent.title}
                </h3>
                
                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                    <div className="text-sm font-medium text-slate-200">
                      <div>{format(upcomingEvent.startDate, "dd MMM", { locale: id })} - {format(upcomingEvent.endDate, "dd MMM yyyy", { locale: id })}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                    <div className="text-sm font-medium text-slate-200">
                      <div>{upcomingEvent.location}</div>
                    </div>
                  </div>
                </div>
                
                <Link 
                  to="/jadwal"
                  className="flex items-center justify-center gap-2 w-full py-4 bg-[#D4AF37] text-[#1B2E5E] font-bold uppercase tracking-wider rounded-lg hover:bg-white transition-colors"
                >
                  Lihat Detail <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
          
        </div>

      </div>
    </section>
  );
}
