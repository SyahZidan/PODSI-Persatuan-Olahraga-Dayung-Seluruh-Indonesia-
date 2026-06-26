import { Link, useParams } from "react-router";
import { ArrowLeft, Calendar, Clock3, Mail, MapPin, ShieldCheck, Users } from "lucide-react";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import { PageHeader } from "../components/PageHeader";
import { eventItems } from "../data/siteData";

export function EventDetailPage() {
  const { id: routeId } = useParams();
  const event = eventItems.find((item) => String(item.id) === routeId) ?? eventItems[0];

  return (
    <div className="flex flex-col">
      <PageHeader
        title={event.title}
        subtitle={event.description}
        breadcrumbs={[{ label: "Event", path: "/event" }, { label: event.title }]}
        backgroundImage={event.image}
      />

      <section className="bg-slate-50 py-14">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-8">
              <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
                <div className="aspect-[16/8] overflow-hidden">
                  <img src={event.image} alt={event.title} className="h-full w-full object-cover" />
                </div>
                <div className="grid gap-8 p-6 md:p-8">
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="border-l-2 border-[#D4AF37] pl-4">
                      <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-slate-400">Host</p>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700">{event.host}</p>
                    </div>
                    <div className="border-l-2 border-[#D4AF37] pl-4">
                      <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-slate-400">Focus</p>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700">{event.focus}</p>
                    </div>
                    <div className="border-l-2 border-[#D4AF37] pl-4">
                      <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-slate-400">Audience</p>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700">{event.audience}</p>
                    </div>
                  </div>

                  <div className="grid gap-8 lg:grid-cols-[1fr_0.92fr]">
                    <div>
                      <h2 className="font-['Bebas_Neue'] text-3xl tracking-wider text-[#1B2E5E]">Event Overview</h2>
                      <p className="mt-4 text-sm leading-7 text-slate-600">{event.description}</p>
                      <div className="mt-6 grid gap-3 sm:grid-cols-3">
                        {event.keyPoints.map((point) => (
                          <div key={point} className="rounded-2xl bg-slate-50 px-4 py-4 text-sm font-medium text-slate-700">
                            {point}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h2 className="font-['Bebas_Neue'] text-3xl tracking-wider text-[#1B2E5E]">Main Agenda</h2>
                      <div className="mt-4 space-y-3">
                        {event.agenda.map((item, index) => (
                          <div key={item} className="grid grid-cols-[auto_1fr] gap-3 rounded-2xl border border-slate-200 px-4 py-4">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1B2E5E] text-xs font-bold text-white">
                              {index + 1}
                            </div>
                            <p className="text-sm text-slate-700">{item}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>

              <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
                <section className="rounded-3xl border border-slate-200 bg-white p-6 md:p-7">
                  <h3 className="font-['Bebas_Neue'] text-3xl tracking-wider text-[#1B2E5E]">Venue Facilities</h3>
                  <div className="mt-5 grid gap-3">
                    {event.facilities.map((facility) => (
                      <div key={facility} className="flex items-start gap-3 border-b border-slate-100 pb-3 text-sm text-slate-600 last:border-b-0 last:pb-0">
                        <ShieldCheck className="mt-0.5 h-4 w-4 text-[#D4AF37]" />
                        <span>{facility}</span>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
                  <div className="border-b border-slate-200 px-6 py-5">
                    <h3 className="font-['Bebas_Neue'] text-3xl tracking-wider text-[#1B2E5E]">Venue Map</h3>
                    <p className="mt-2 text-sm text-slate-500">Lokasi singkat venue supaya pengunjung, media, dan kontingen bisa orientasi lebih cepat.</p>
                  </div>
                  <iframe
                    title={`${event.title} map`}
                    src={`https://www.google.com/maps?q=${encodeURIComponent(event.mapQuery)}&output=embed`}
                    className="h-[320px] w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </section>
              </div>

              <Link
                to="/event"
                className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#1B2E5E] transition-colors hover:text-[#D4AF37]"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Events
              </Link>
            </div>

            <aside className="space-y-6">
              <section className="rounded-3xl bg-[#112b56] p-6 text-white">
                <h3 className="font-['Bebas_Neue'] text-3xl tracking-wider">Quick Details</h3>
                <div className="mt-6 space-y-4 text-sm text-slate-200">
                  <div className="flex items-start gap-3">
                    <Calendar className="mt-0.5 h-5 w-5 text-[#D4AF37]" />
                    <span>{format(event.startDate, "dd MMMM yyyy", { locale: id })} - {format(event.endDate, "dd MMMM yyyy", { locale: id })}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 text-[#D4AF37]" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="h-5 w-5 text-[#D4AF37]" />
                    <span>{event.participants} participants</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock3 className="h-5 w-5 text-[#D4AF37]" />
                    <span>{event.type}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-[#D4AF37]" />
                    <span>{event.contact}</span>
                  </div>
                </div>
              </section>

              <section className="rounded-3xl border border-slate-200 bg-white p-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#D4AF37]">Participation Notes</p>
                <div className="mt-4 space-y-3 text-sm leading-7 text-slate-600">
                  <p>Pendaftaran kontingen, verifikasi perlengkapan, dan briefing teknis mengikuti komunikasi resmi dari panitia.</p>
                  <p>Media dan tamu undangan disarankan tiba lebih awal untuk akses venue dan titik dokumentasi terbaik.</p>
                  <p>Perubahan agenda lapangan akan diumumkan melalui kanal resmi PODSI dan koordinator event.</p>
                </div>
              </section>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
