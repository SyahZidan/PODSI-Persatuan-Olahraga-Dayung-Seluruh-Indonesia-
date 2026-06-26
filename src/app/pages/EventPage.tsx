import { useMemo, useState } from "react";
import { Link } from "react-router";
import { ArrowRight, Calendar, MapPin, Users } from "lucide-react";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import { PageHeader } from "../components/PageHeader";
import { eventItems } from "../data/siteData";

const filters = ["Semua", "Upcoming", "Selesai"] as const;

export function EventPage() {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("Semua");

  const filtered = useMemo(
    () =>
      eventItems.filter((event) => {
        if (activeFilter === "Upcoming") return event.status === "upcoming";
        if (activeFilter === "Selesai") return event.status === "selesai";
        return true;
      }),
    [activeFilter]
  );

  return (
    <div className="flex flex-col w-full">
      <PageHeader
        title="Event & Kegiatan"
        subtitle="Informasi lengkap mengenai kegiatan, seminar, pelatihan, dan acara organisasi PODSI."
        breadcrumbs={[{ label: "Event" }]}
        backgroundImage="https://images.unsplash.com/photo-1590330813083-fc22d4b6a48c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080"
      />

      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-wrap gap-3 mb-12">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-3 rounded-xl text-sm font-bold uppercase tracking-wider transition-all duration-200 ${
                  activeFilter === filter ? "bg-[#1B2E5E] text-white shadow-lg shadow-[#1B2E5E]/20" : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filtered.map((event) => (
              <article key={event.id} className="group bg-white rounded-2xl overflow-hidden border border-slate-100 hover:shadow-xl hover:border-[#D4AF37]/20 transition-all duration-300">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-72 aspect-video md:aspect-auto relative overflow-hidden shrink-0">
                    <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute top-4 left-4">
                      <span className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider shadow-md ${event.status === "upcoming" ? "bg-emerald-500 text-white" : "bg-slate-500 text-white"}`}>
                        {event.status === "upcoming" ? "Akan Datang" : "Selesai"}
                      </span>
                    </div>
                  </div>

                  <div className="flex-1 p-6 md:p-8 flex flex-col">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="px-3 py-1 bg-[#D4AF37]/10 text-[#8d6b11] text-xs font-bold uppercase tracking-wider rounded-full border border-[#D4AF37]/20">
                        {event.type}
                      </span>
                    </div>

                    <h3 className="font-['Bebas_Neue'] text-2xl md:text-3xl tracking-wider text-[#1B2E5E] mb-3 group-hover:text-[#D4AF37] transition-colors">
                      {event.title}
                    </h3>

                    <p className="text-sm text-slate-500 leading-relaxed mb-4 line-clamp-3">{event.description}</p>

                    <div className="space-y-2 mb-6">
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Calendar className="w-4 h-4 text-[#D4AF37] shrink-0" />
                        <span className="font-medium">{format(event.startDate, "dd MMM", { locale: id })} - {format(event.endDate, "dd MMM yyyy", { locale: id })}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0" />
                        <span className="font-medium">{event.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Users className="w-4 h-4 text-[#D4AF37] shrink-0" />
                        <span className="font-medium">{event.participants} Peserta</span>
                      </div>
                    </div>

                    <div className="mt-auto">
                      <Link to={`/event/${event.id}`} className="inline-flex items-center gap-2 text-[#D4AF37] font-bold text-sm uppercase tracking-wider group-hover:gap-3 transition-all">
                        Lihat Detail <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
