import { useMemo, useState } from "react";
import { CalendarDays, Flag, MapPin, Trophy } from "lucide-react";
import { format, isSameDay, isWithinInterval } from "date-fns";
import { id } from "date-fns/locale";
import { PageHeader } from "../components/PageHeader";
import { Calendar } from "../components/ui/calendar";
import { scheduleItems } from "../data/siteData";

export function JadwalPage() {
  const [category, setCategory] = useState<"Semua" | "Nasional" | "Internasional">("Semua");
  const [status, setStatus] = useState<"Semua" | "upcoming" | "selesai">("Semua");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(scheduleItems[0]?.date);

  const filtered = useMemo(
    () =>
      scheduleItems.filter((item) => {
        const matchCategory = category === "Semua" || item.type === category;
        const matchStatus = status === "Semua" || item.status === status;
        return matchCategory && matchStatus;
      }),
    [category, status]
  );

  const selectedEvents = useMemo(() => {
    if (!selectedDate) return filtered;
    return filtered.filter((item) =>
      item.endDate
        ? isWithinInterval(selectedDate, { start: item.date, end: item.endDate })
        : isSameDay(item.date, selectedDate)
    );
  }, [filtered, selectedDate]);

  return (
    <div className="flex flex-col">
      <PageHeader
        title="Jadwal Lomba"
        subtitle="Kalender kompetisi nasional dan internasional untuk membantu atlet, pengurus, dan penonton memantau agenda terdekat."
        breadcrumbs={[{ label: "Jadwal Lomba" }]}
        backgroundImage="https://images.unsplash.com/photo-1652017771620-94e53c9edd94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
      />

      <section className="bg-slate-50 py-14">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid gap-8 xl:grid-cols-[0.82fr_1.18fr]">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 md:p-6">
              <div className="flex flex-col gap-5">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#D4AF37]">Competition Calendar</p>
                  <h2 className="mt-3 font-['Bebas_Neue'] text-3xl tracking-wider text-[#1B2E5E]">Pilih Tanggal Lomba</h2>
                </div>

                <div className="flex flex-wrap gap-2">
                  {["Semua", "Nasional", "Internasional"].map((item) => (
                    <button
                      key={item}
                      onClick={() => setCategory(item as "Semua" | "Nasional" | "Internasional")}
                      className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                        category === item ? "bg-[#1B2E5E] text-white" : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  {["Semua", "upcoming", "selesai"].map((item) => (
                    <button
                      key={item}
                      onClick={() => setStatus(item as "Semua" | "upcoming" | "selesai")}
                      className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                        status === item ? "bg-[#D4AF37] text-[#1B2E5E]" : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {item === "upcoming" ? "Upcoming" : item === "selesai" ? "Completed" : "All"}
                    </button>
                  ))}
                </div>

                <div className="rounded-3xl bg-slate-50 p-3">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    locale={id}
                    modifiers={{
                      eventDay: filtered.map((item) => item.date)
                    }}
                    modifiersClassNames={{
                      eventDay: "relative after:absolute after:bottom-1 after:left-1/2 after:h-1.5 after:w-1.5 after:-translate-x-1/2 after:rounded-full after:bg-[#D4AF37]"
                    }}
                    classNames={{
                      month: "w-full",
                      table: "w-full",
                      head_cell: "w-full text-center text-[11px] uppercase tracking-wider text-slate-400",
                      cell: "h-11 w-full text-center",
                      day: "mx-auto flex h-10 w-10 items-center justify-center rounded-full text-sm",
                      day_selected: "bg-[#1B2E5E] text-white hover:bg-[#1B2E5E]"
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 md:p-7">
              <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#D4AF37]">Selected Agenda</p>
                  <h2 className="mt-3 font-['Bebas_Neue'] text-3xl tracking-wider text-[#1B2E5E]">
                    {selectedDate ? format(selectedDate, "dd MMMM yyyy", { locale: id }) : "Semua Tanggal"}
                  </h2>
                </div>
                <p className="max-w-md text-sm text-slate-500">Klik tanggal pada kalender untuk melihat lomba pada hari tersebut. Event multi-hari akan tetap muncul selama rentang tanggal aktif.</p>
              </div>

              <div className="mt-8 grid gap-4">
                {(selectedEvents.length ? selectedEvents : filtered).map((item) => (
                  <div key={item.id} className="grid gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-5 lg:grid-cols-[auto_1fr_auto] lg:items-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1B2E5E] text-white">
                      {item.type === "Internasional" ? <Flag className="h-6 w-6 text-[#D4AF37]" /> : <Trophy className="h-6 w-6 text-[#D4AF37]" />}
                    </div>
                    <div>
                      <div className="flex flex-wrap gap-2">
                        <span className="rounded-full bg-[#D4AF37]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#8d6b11]">{item.type}</span>
                        <span className="rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">{item.discipline}</span>
                      </div>
                      <h3 className="mt-3 font-['Bebas_Neue'] text-3xl tracking-wider text-[#1B2E5E]">{item.title}</h3>
                      <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-600">
                        <span className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4 text-[#D4AF37]" />{format(item.date, "dd MMM yyyy", { locale: id })}{item.endDate ? ` - ${format(item.endDate, "dd MMM yyyy", { locale: id })}` : ""}</span>
                        <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-[#D4AF37]" />{item.location}</span>
                      </div>
                    </div>
                    <div className="flex flex-col items-start gap-2 lg:items-end">
                      <span className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${item.status === "upcoming" ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-600"}`}>
                        {item.status === "upcoming" ? "Upcoming" : "Completed"}
                      </span>
                      <span className="text-sm font-medium text-slate-500">{item.level}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
