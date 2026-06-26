import { useMemo, useState } from "react";
import { Link } from "react-router";
import { ArrowRight, Compass, Medal, TimerReset, Users, Waves, Zap } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { athleteItems } from "../data/siteData";

const sportIcons = {
  Semua: Waves,
  Rowing: Waves,
  "Canoe Flatwater": Zap,
  "Dragon Boat": Users,
  "Stand Up Paddle": Compass,
  "Canoe Slalom": TimerReset
} as const;

export function AtletPage() {
  const [sport, setSport] = useState("Semua");
  const [province, setProvince] = useState("Semua");

  const sports = ["Semua", ...new Set(athleteItems.map((item) => item.sport))];
  const provinces = ["Semua", ...new Set(athleteItems.map((item) => item.province))];

  const filtered = useMemo(
    () =>
      athleteItems.filter((item) => {
        const matchSport = sport === "Semua" || item.sport === sport;
        const matchProvince = province === "Semua" || item.province === province;
        return matchSport && matchProvince;
      }),
    [province, sport]
  );

  return (
    <div className="flex flex-col">
      <PageHeader
        title="Profil Atlet"
        subtitle="Daftar atlet dayung unggulan Indonesia lengkap dengan cabang, asal daerah, dan capaian prestasi."
        breadcrumbs={[{ label: "Atlet" }]}
        backgroundImage="https://images.unsplash.com/photo-1707808438962-268f5f384ba2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
      />

      <section className="bg-slate-50 py-14">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mb-10 max-w-2xl">
            <h2 className="font-['Bebas_Neue'] text-3xl tracking-wider text-[#1B2E5E] md:text-4xl">Athlete Directory</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Gunakan filter cabang dan provinsi untuk melihat atlet yang paling relevan. Setiap profil mengarah ke halaman detail berisi biodata, performa, personal best, dan perjalanan kompetitif.
            </p>
          </div>

          <div className="mb-10 grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-3xl border border-slate-200 bg-white p-5">
              <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.28em] text-[#D4AF37]">Filter Cabang</p>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {sports.map((item) => {
                  const Icon = sportIcons[item as keyof typeof sportIcons] ?? Waves;
                  const active = sport === item;

                  return (
                    <button
                      key={item}
                      onClick={() => setSport(item)}
                      className={`flex items-center gap-3 rounded-2xl border px-4 py-4 text-left transition-all ${
                        active ? "border-[#1B2E5E] bg-[#112b56] text-white" : "border-slate-200 bg-slate-50 text-slate-700 hover:border-[#D4AF37]"
                      }`}
                    >
                      <span className={`flex h-10 w-10 items-center justify-center rounded-2xl ${active ? "bg-white/10 text-[#D4AF37]" : "bg-white text-[#1B2E5E]"}`}>
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <div className="text-sm font-bold uppercase tracking-wider">{item}</div>
                        <div className={`text-xs ${active ? "text-slate-300" : "text-slate-500"}`}>Filter athlete profiles</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-5">
              <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.28em] text-[#D4AF37]">Filter Provinsi</p>
              <div className="flex flex-wrap gap-2">
                {provinces.map((item) => (
                  <button
                    key={item}
                    onClick={() => setProvince(item)}
                    className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider ${province === item ? "bg-[#D4AF37] text-[#1B2E5E]" : "bg-slate-100 text-slate-600"}`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((athlete) => (
              <div key={athlete.id} className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
                <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-b from-[#eef6ff] to-[#d9e9ff]">
                  <img src={athlete.image} alt={athlete.name} className="h-full w-full object-contain object-bottom px-5 pt-5" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#081127]/80 via-[#081127]/15 to-transparent" />
                  <div className="absolute right-4 top-4 flex items-center gap-2 rounded-full bg-[#D4AF37] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#1B2E5E]">
                    <Medal className="h-4 w-4" />
                    {athlete.medals} medals
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#D4AF37]">{athlete.sport}</p>
                    <h3 className="mt-2 font-['Bebas_Neue'] text-3xl tracking-wider">{athlete.name}</h3>
                    <p className="mt-1 text-sm text-slate-200">{athlete.province} · {athlete.club}</p>
                  </div>
                </div>

                <div className="p-5">
                  <div className="mb-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#D4AF37]">{athlete.role}</div>
                  <p className="text-sm leading-7 text-slate-500">{athlete.bio}</p>

                  <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                    <div className="rounded-2xl bg-slate-50 p-3">
                      <div className="font-['Bebas_Neue'] text-2xl tracking-wider text-[#1B2E5E]">{athlete.stats.starts}</div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Starts</div>
                    </div>
                    <div className="rounded-2xl bg-slate-50 p-3">
                      <div className="font-['Bebas_Neue'] text-2xl tracking-wider text-[#1B2E5E]">{athlete.stats.podiums}</div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Podiums</div>
                    </div>
                    <div className="rounded-2xl bg-slate-50 p-3">
                      <div className="font-['Bebas_Neue'] text-2xl tracking-wider text-[#1B2E5E]">{athlete.stats.nationalTitles}</div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Titles</div>
                    </div>
                  </div>

                  <Link to={`/atlet/${athlete.id}`} className="mt-5 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#1B2E5E] transition-colors hover:text-[#D4AF37]">
                    View Full Profile <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
