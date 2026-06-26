import { useMemo, useState } from "react";
import { Download } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { resultItems } from "../data/siteData";

export function HasilPage() {
  const [category, setCategory] = useState<"Semua" | "Nasional" | "Internasional">("Semua");
  const [year, setYear] = useState<"Semua" | number>("Semua");

  const years = ["Semua", ...new Set(resultItems.map((item) => item.year))] as const;
  const filtered = useMemo(
    () =>
      resultItems.filter((item) => {
        const matchCategory = category === "Semua" || item.category === category;
        const matchYear = year === "Semua" || item.year === year;
        return matchCategory && matchYear;
      }),
    [category, year]
  );

  return (
    <div className="flex flex-col">
      <PageHeader
        title="Hasil Lomba"
        subtitle="Ringkasan klasemen, medali, dan dokumen hasil dari kejuaraan nasional maupun internasional."
        breadcrumbs={[{ label: "Hasil Lomba" }]}
        backgroundImage="https://images.unsplash.com/photo-1652017771620-94e53c9edd94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
      />

      <section className="bg-slate-50 py-16">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mb-8 flex flex-wrap gap-3">
            {["Semua", "Nasional", "Internasional"].map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item as "Semua" | "Nasional" | "Internasional")}
                className={`rounded-xl px-5 py-3 text-sm font-bold uppercase tracking-wider ${category === item ? "bg-[#1B2E5E] text-white" : "bg-white text-slate-600 border border-slate-200"}`}
              >
                {item}
              </button>
            ))}
            {years.map((item) => (
              <button
                key={String(item)}
                onClick={() => setYear(item)}
                className={`rounded-xl px-5 py-3 text-sm font-bold uppercase tracking-wider ${year === item ? "bg-[#D4AF37] text-[#1B2E5E]" : "bg-white text-slate-600 border border-slate-200"}`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="space-y-8">
            {filtered.map((item) => (
              <div key={item.id} className="overflow-hidden rounded-[28px] bg-white border border-slate-100 shadow-xl shadow-slate-200/50">
                <div className="flex flex-col gap-4 border-b border-slate-100 px-8 py-6 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <div className="flex flex-wrap gap-2">
                      <span className="rounded-full bg-[#1B2E5E] px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">{item.category}</span>
                      <span className="rounded-full bg-[#D4AF37]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#8d6b11]">{item.competitionClass}</span>
                    </div>
                    <h2 className="mt-3 font-['Bebas_Neue'] text-4xl tracking-wider text-[#1B2E5E]">{item.eventName}</h2>
                    <p className="text-sm text-slate-500">{item.location} · {item.year} · {item.sport}</p>
                  </div>
                  <button className="inline-flex items-center gap-2 rounded-xl bg-slate-100 px-5 py-3 text-sm font-bold uppercase tracking-wider text-[#1B2E5E] transition-colors hover:bg-[#1B2E5E] hover:text-white">
                    <Download className="h-4 w-4" />
                    {item.documentLabel}
                  </button>
                </div>

                <div className="overflow-x-auto px-4 py-4 md:px-8">
                  <table className="min-w-full text-left">
                    <thead>
                      <tr className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        <th className="px-4 py-3">Peringkat</th>
                        <th className="px-4 py-3">Kontingen</th>
                        <th className="px-4 py-3">Medali / Hasil</th>
                        <th className="px-4 py-3">Catatan</th>
                      </tr>
                    </thead>
                    <tbody>
                      {item.standings.map((row) => (
                        <tr key={`${item.id}-${row.rank}`} className="border-t border-slate-100 text-sm text-slate-600">
                          <td className="px-4 py-4 font-bold text-[#1B2E5E]">{row.rank}</td>
                          <td className="px-4 py-4">{row.contingent}</td>
                          <td className="px-4 py-4">{row.medal}</td>
                          <td className="px-4 py-4">{row.notes}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
