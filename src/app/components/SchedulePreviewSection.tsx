import { Link } from "react-router";
import { ArrowRight, Calendar, MapPin, Trophy, Flag } from "lucide-react";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import { scheduleItems } from "../data/siteData";

const schedules = scheduleItems.filter((item) => item.status === "upcoming").slice(0, 3);

export function SchedulePreviewSection() {
  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="space-y-4 max-w-2xl">
            <span className="text-[#D4AF37] font-bold uppercase tracking-widest text-sm flex items-center gap-2">
              <div className="w-8 h-0.5 bg-[#D4AF37]" /> Kalender
            </span>
            <h2 className="font-['Bebas_Neue'] text-5xl md:text-6xl tracking-wider text-[#1B2E5E]">
              Jadwal <span className="text-[#D4AF37]">Lomba</span> Terdekat
            </h2>
            <p className="text-slate-600 text-lg">
              Persiapkan diri Anda untuk menyaksikan dan mendukung atlet dayung kebanggaan Indonesia di berbagai ajang bergengsi mendatang.
            </p>
          </div>
          
          <Link 
            to="/jadwal"
            className="flex items-center gap-2 text-[#1B2E5E] font-bold uppercase tracking-wide hover:text-[#D4AF37] transition-colors border-b-2 border-transparent hover:border-[#D4AF37] pb-1 shrink-0"
          >
            Lihat Kalender Lengkap <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {schedules.map((item, index) => (
            <div 
              key={item.id}
              className="bg-white rounded-2xl p-8 border border-slate-100 shadow-xl shadow-slate-200/40 hover:shadow-2xl hover:border-[#D4AF37]/30 transition-all duration-300 group"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="w-14 h-14 rounded-xl bg-[#1B2E5E]/5 flex items-center justify-center text-[#1B2E5E] group-hover:bg-[#1B2E5E] group-hover:text-white transition-colors duration-300">
                  {item.type === "Internasional" ? <Flag className="w-6 h-6" /> : <Trophy className="w-6 h-6" />}
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                  item.type === "Nasional" ? "bg-blue-100 text-blue-700" : "bg-[#D4AF37]/20 text-[#D4AF37]"
                }`}>
                  {item.type}
                </span>
              </div>

              <h3 className="font-['Bebas_Neue'] text-3xl tracking-wider text-slate-900 mb-6 group-hover:text-[#1B2E5E] transition-colors">
                {item.title}
              </h3>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3 text-slate-500">
                  <Calendar className="w-5 h-5 text-[#D4AF37] shrink-0" />
                  <span className="font-medium text-sm">{format(item.date, "dd MMMM yyyy", { locale: id })}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-500">
                  <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0" />
                  <span className="font-medium text-sm">{item.location}</span>
                </div>
              </div>

              <Link 
                to="/jadwal"
                className="flex items-center justify-between w-full p-4 rounded-xl bg-slate-50 text-slate-900 font-bold uppercase text-sm tracking-wider group-hover:bg-[#D4AF37] group-hover:text-[#1B2E5E] transition-all"
              >
                Detail Event <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
