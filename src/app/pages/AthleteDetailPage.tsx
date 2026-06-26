import { Link, useParams } from "react-router";
import { ArrowLeft, ArrowRight, MapPin, Medal, Timer, Trophy, Waves } from "lucide-react";
import { athleteItems } from "../data/siteData";

export function AthleteDetailPage() {
  const { id } = useParams();
  const athlete = athleteItems.find((item) => String(item.id) === id) ?? athleteItems[0];
  const relatedAthletes = athleteItems.filter((item) => item.id !== athlete.id).slice(0, 3);

  const facts = [
    { label: "Lahir", value: `${athlete.placeOfBirth}, ${athlete.dateOfBirth}` },
    { label: "Fisik", value: `${athlete.heightCm} cm / ${athlete.weightKg} kg` },
    { label: "Klub", value: athlete.club },
    { label: "Pelatih", value: athlete.coach },
    { label: "Base Camp", value: athlete.trainingBase },
    { label: "Panggilan", value: athlete.nickname }
  ];

  return (
    <div className="flex w-full flex-col bg-white">
      <section className="relative overflow-hidden border-b border-slate-200 bg-[linear-gradient(180deg,#f7fbff_0%,#ffffff_68%)] pt-24">
        <div className="absolute left-0 top-0 h-full w-full bg-[radial-gradient(circle_at_20%_15%,rgba(27,92,184,0.12),transparent_28%),radial-gradient(circle_at_82%_28%,rgba(212,175,55,0.10),transparent_22%)]" />
        <div className="absolute right-0 top-24 hidden h-[420px] w-[32vw] min-w-[340px] rounded-l-full bg-[#1B5CB8]/6 lg:block" />

        <div className="container relative mx-auto px-4 pb-16 md:px-8">
          <Link
            to="/atlet"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#1B2E5E] transition-colors hover:text-[#D4AF37]"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke atlet
          </Link>

          <div className="mt-10 grid gap-10 xl:grid-cols-[1.15fr_0.85fr] xl:items-end">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-3 rounded-full border border-[#1B5CB8]/15 bg-white/80 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.24em] text-[#1B5CB8] backdrop-blur">
                <Waves className="h-4 w-4" />
                {athlete.role}
              </div>

              <h1 className="mt-6 font-['Bebas_Neue'] text-[4.5rem] leading-[0.88] tracking-wider text-[#112b56] sm:text-[5.5rem] lg:text-[7rem]">
                {athlete.name}
              </h1>

              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                <span>{athlete.province}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
                <span>{athlete.sport}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
                <span>{athlete.age} tahun</span>
              </div>

              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-slate-600">
                {athlete.bio}
              </p>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                <div className="border-l-4 border-[#D4AF37] pl-4">
                  <div className="font-['Bebas_Neue'] text-5xl tracking-wider text-[#112b56]">{athlete.medalsBreakdown.gold}</div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">Gold medals</div>
                </div>
                <div className="border-l-4 border-slate-300 pl-4">
                  <div className="font-['Bebas_Neue'] text-5xl tracking-wider text-[#112b56]">{athlete.medalsBreakdown.silver}</div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">Silver medals</div>
                </div>
                <div className="border-l-4 border-[#c38b67] pl-4">
                  <div className="font-['Bebas_Neue'] text-5xl tracking-wider text-[#112b56]">{athlete.medalsBreakdown.bronze}</div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">Bronze medals</div>
                </div>
              </div>
            </div>

            <div className="relative flex min-h-[360px] items-end justify-center xl:min-h-[560px]">
              <div className="absolute bottom-5 h-64 w-64 rounded-full bg-[#dbeeff]" />
              <div className="absolute bottom-0 h-24 w-full rounded-t-[999px] bg-[linear-gradient(90deg,rgba(27,92,184,0.08),rgba(27,92,184,0.02))]" />
              <img
                src={athlete.image}
                alt={athlete.name}
                className="relative z-10 max-h-[620px] w-full object-contain object-bottom drop-shadow-[0_30px_50px_rgba(17,43,86,0.18)]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white">
        <div className="container mx-auto grid gap-0 px-4 md:px-8 lg:grid-cols-[1fr_1fr_1fr_1fr]">
          <div className="border-b border-slate-200 px-0 py-6 lg:border-b-0 lg:border-r">
            <div className="text-[11px] font-bold uppercase tracking-[0.24em] text-slate-400">Keikutsertaan</div>
            <div className="mt-2 font-['Bebas_Neue'] text-5xl tracking-wider text-[#112b56]">{athlete.stats.starts}</div>
          </div>
          <div className="border-b border-slate-200 px-0 py-6 lg:border-b-0 lg:border-r lg:px-6">
            <div className="text-[11px] font-bold uppercase tracking-[0.24em] text-slate-400">Podium</div>
            <div className="mt-2 font-['Bebas_Neue'] text-5xl tracking-wider text-[#112b56]">{athlete.stats.podiums}</div>
          </div>
          <div className="border-b border-slate-200 px-0 py-6 lg:border-b-0 lg:border-r lg:px-6">
            <div className="text-[11px] font-bold uppercase tracking-[0.24em] text-slate-400">Gelar nasional</div>
            <div className="mt-2 font-['Bebas_Neue'] text-5xl tracking-wider text-[#112b56]">{athlete.stats.nationalTitles}</div>
          </div>
          <div className="px-0 py-6 lg:px-6">
            <div className="text-[11px] font-bold uppercase tracking-[0.24em] text-slate-400">Total medali</div>
            <div className="mt-2 font-['Bebas_Neue'] text-5xl tracking-wider text-[#112b56]">{athlete.medals}</div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid gap-14 xl:grid-cols-[0.92fr_1.08fr]">
            <div>
              <div className="mb-8 flex items-center gap-3">
                <MapPin className="h-5 w-5 text-[#1B5CB8]" />
                <h2 className="text-4xl tracking-tight text-[#112b56] md:text-5xl">Profil Atlet</h2>
              </div>

              <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {facts.map((item) => (
                  <div key={item.label} className="border-b border-slate-200 pb-4">
                    <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">{item.label}</div>
                    <div className="mt-2 text-sm font-semibold leading-relaxed text-slate-700">{item.value}</div>
                  </div>
                ))}
              </div>

              <div className="mt-10 grid gap-4">
                {athlete.profileSpecs.map((spec) => (
                  <div key={spec} className="flex items-start gap-3 border-l-2 border-[#D4AF37] pl-4 text-sm font-medium leading-relaxed text-slate-700">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#1B5CB8]" />
                    <span>{spec}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-8 flex items-center gap-3">
                <Timer className="h-5 w-5 text-[#D4AF37]" />
                <h2 className="text-4xl tracking-tight text-[#112b56] md:text-5xl">Personal Best</h2>
              </div>

              <div className="space-y-4">
                {athlete.personalBestResults.map((row, index) => (
                  <div key={`${row.event}-${row.date}`} className="grid gap-4 border-t border-slate-200 py-5 md:grid-cols-[1.2fr_0.7fr_0.7fr_1fr]">
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-[0.22em] text-slate-400">Event #{index + 1}</div>
                      <div className="mt-2 text-lg font-semibold text-[#112b56]">{row.event}</div>
                      <div className="mt-2 text-sm text-slate-500">{row.competition}</div>
                    </div>
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-[0.22em] text-slate-400">Result</div>
                      <div className="mt-2 font-['Bebas_Neue'] text-4xl tracking-wider text-[#1B5CB8]">{row.result}</div>
                    </div>
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-[0.22em] text-slate-400">Medal</div>
                      <div className="mt-2 text-base font-semibold text-slate-700">{row.medal}</div>
                    </div>
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-[0.22em] text-slate-400">Host / Date</div>
                      <div className="mt-2 text-sm font-semibold text-slate-700">{row.location}</div>
                      <div className="mt-1 text-sm text-slate-500">{row.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-[#fbfdff] py-16">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-4xl tracking-tight text-[#112b56] md:text-6xl">Previous Results</h2>
              <p className="mt-3 max-w-2xl text-sm text-slate-500">
                Jejak performa kompetitif terbaru yang membentuk profil permainan dan perkembangan atlet.
              </p>
            </div>
          </div>

          <div className="mt-10 overflow-x-auto">
            <table className="min-w-full border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-left">
                  {["Rank", "Event", "Result", "Points", "Stage", "Age", "Competition", "Host", "Date"].map((heading) => (
                    <th key={heading} className="px-4 py-4 text-[11px] font-bold uppercase tracking-[0.22em] text-slate-400">
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {athlete.previousResults.map((row) => (
                  <tr key={`${row.rank}-${row.event}-${row.date}`} className="border-b border-slate-100">
                    <td className="px-4 py-5 text-sm font-semibold text-[#112b56]">{row.rank}</td>
                    <td className="px-4 py-5 text-sm text-slate-700">{row.event}</td>
                    <td className="px-4 py-5 text-sm text-slate-700">{row.result}</td>
                    <td className="px-4 py-5 text-sm text-slate-700">{row.points}</td>
                    <td className="px-4 py-5 text-sm text-slate-700">{row.stage}</td>
                    <td className="px-4 py-5 text-sm text-slate-700">{row.age}</td>
                    <td className="px-4 py-5 text-sm text-slate-700">{row.competition}</td>
                    <td className="px-4 py-5 text-sm text-slate-700">{row.location}</td>
                    <td className="px-4 py-5 text-sm text-slate-700">{row.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white py-16">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid gap-14 xl:grid-cols-[0.95fr_1.05fr]">
            <div>
              <h2 className="text-4xl tracking-tight text-[#112b56] md:text-5xl">Perjalanan Kompetitif</h2>
              <div className="mt-10 space-y-6">
                {athlete.history.map((hist) => (
                  <div key={`${athlete.id}-${hist.year}`} className="grid gap-4 border-t border-slate-200 pt-6 md:grid-cols-[100px_1fr]">
                    <div className="font-['Bebas_Neue'] text-4xl tracking-wider text-[#1B5CB8]">{hist.year}</div>
                    <div>
                      <h3 className="text-xl font-semibold text-[#112b56]">{hist.label}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{hist.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="border-l-4 border-[#D4AF37] pl-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#D4AF37]">Prestasi utama</p>
                <div className="mt-6 space-y-4">
                  {athlete.achievements.map((item) => (
                    <div key={item} className="text-base leading-relaxed text-slate-700">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white py-16">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex items-end justify-between gap-6">
            <h2 className="text-4xl tracking-tight text-[#112b56] md:text-5xl">Atlet Lain</h2>
            <Link to="/atlet" className="hidden text-sm font-bold uppercase tracking-[0.18em] text-[#112b56] transition-colors hover:text-[#D4AF37] md:inline-flex">
              Lihat semua
            </Link>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {relatedAthletes.map((relAthlete) => (
              <Link
                to={`/atlet/${relAthlete.id}`}
                key={relAthlete.id}
                className="group border-t-4 border-transparent pt-6 transition-colors hover:border-[#1B5CB8]"
              >
                <div className="flex min-h-[250px] items-end justify-center bg-gradient-to-b from-[#f5f9ff] to-[#e8f0fb]">
                  <img src={relAthlete.image} alt={relAthlete.name} className="h-60 object-contain transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="mt-5">
                  <div className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#1B5CB8]">{relAthlete.sport}</div>
                  <h3 className="mt-3 font-['Bebas_Neue'] text-3xl tracking-wider text-[#112b56]">{relAthlete.name}</h3>
                  <div className="mt-2 text-sm text-slate-500">{relAthlete.province}</div>
                  <div className="mt-4 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-[#112b56] transition-colors group-hover:text-[#D4AF37]">
                    Buka profil
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
