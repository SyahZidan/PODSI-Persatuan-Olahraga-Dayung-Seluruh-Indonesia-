import { useMemo, useState } from "react";
import { Link } from "react-router";
import { ArrowRight, Anchor, Building2, MapPin, Phone, Search, ShoppingBag, Waves } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { PageHeader } from "../components/PageHeader";
import { directoryItems } from "../data/siteData";

const typeFilters = [
  { key: "Semua", label: "All", icon: Waves },
  { key: "Tempat Wisata", label: "Destinations", icon: MapPin },
  { key: "Klub Dayung", label: "Rowing Clubs", icon: Anchor },
  { key: "Penjual Alat", label: "Equipment", icon: ShoppingBag },
] as const;

export function InfoDayungPage() {
  const [activeType, setActiveType] = useState("Semua");
  const [query, setQuery] = useState("");
  const [province, setProvince] = useState("Semua");

  const provinces = ["Semua", ...new Set(directoryItems.map((item) => item.province))];

  const filtered = useMemo(
    () =>
      directoryItems.filter((item) => {
        const matchType = activeType === "Semua" || item.type === activeType;
        const matchProvince = province === "Semua" || item.province === province;
        const matchQuery = !query || item.name.toLowerCase().includes(query.toLowerCase()) || item.city.toLowerCase().includes(query.toLowerCase());
        return matchType && matchProvince && matchQuery;
      }),
    [activeType, province, query]
  );

  return (
    <div className="flex flex-col">
      <PageHeader
        title="Know More"
        subtitle="Directory of locations, clubs, and equipment providers across Indonesia's rowing ecosystem."
        breadcrumbs={[{ label: "Know More" }]}
        backgroundImage="https://images.unsplash.com/photo-1625795893666-a67ceb0b0595?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
      />

      <section className="bg-slate-50 py-12">
        <div className="container mx-auto px-4 md:px-8">
          {/* Search + Filters */}
          <div className="rounded-2xl bg-white p-5 border border-slate-100 shadow-lg shadow-slate-200/40 mb-8">
            <div className="grid gap-5 lg:grid-cols-[1fr_auto]">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search by name, location, or city..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#D4AF37]"
                />
              </div>

              {/* Province filter */}
              <div className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-slate-400 shrink-0" />
                <select
                  value={province}
                  onChange={(e) => setProvince(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-bold uppercase tracking-wider text-slate-700 outline-none transition focus:border-[#D4AF37] cursor-pointer"
                >
                  {provinces.map((item) => (
                    <option key={item} value={item}>{item === "Semua" ? "All Provinces" : item}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Type filter icons */}
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {typeFilters.map(({ key, label, icon: Icon }) => {
                const active = activeType === key;
                return (
                  <button
                    key={key}
                    onClick={() => setActiveType(key)}
                    className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all ${
                      active ? "border-[#1B2E5E] bg-[#112b56] text-white shadow-lg shadow-[#1B2E5E]/15" : "border-slate-200 bg-slate-50 text-slate-700 hover:border-[#D4AF37]"
                    }`}
                  >
                    <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${active ? "bg-white/10 text-[#D4AF37]" : "bg-white text-[#1B2E5E]"}`}>
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider">{label}</div>
                      <div className={`text-[10px] ${active ? "text-slate-300" : "text-slate-500"}`}>
                        {directoryItems.filter((i) => key === "Semua" || i.type === key).length} entries
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Results count */}
          <div className="mb-5 flex items-center justify-between">
            <p className="text-sm text-slate-500">{filtered.length} result{filtered.length !== 1 ? "s" : ""} found</p>
          </div>

          {/* Directory Cards */}
          <div className="grid gap-5 xl:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filtered.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ delay: index * 0.04 }}
                >
                  <Link
                    to={`/info/${item.id}`}
                    className="group block overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-lg shadow-slate-200/40 transition-all hover:shadow-xl hover:border-[#D4AF37]/30"
                  >
                    <div className="grid gap-0 md:grid-cols-[200px_1fr]">
                      <div className="h-full min-h-[180px] overflow-hidden">
                        <img src={item.image} alt={item.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      </div>
                      <div className="p-5">
                        <div className="flex flex-wrap gap-2">
                          <span className="rounded-full bg-[#D4AF37]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#8d6b11]">{item.type}</span>
                          {item.specialties.slice(0, 2).map((tag) => (
                            <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">{tag}</span>
                          ))}
                        </div>
                        <h3 className="mt-3 font-['Bebas_Neue'] text-2xl tracking-wider text-[#1B2E5E] group-hover:text-[#D4AF37] transition-colors">{item.name}</h3>
                        <p className="mt-2 text-xs leading-relaxed text-slate-500 line-clamp-2">{item.description}</p>
                        <div className="mt-3 space-y-1.5 text-xs text-slate-600">
                          <div className="inline-flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />{item.city}, {item.province}</div>
                          <div className="inline-flex items-center gap-2 ml-4"><Phone className="h-3.5 w-3.5 text-[#D4AF37]" />{item.contact}</div>
                        </div>
                        <div className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#1B2E5E] group-hover:text-[#D4AF37] group-hover:gap-2.5 transition-all">
                          View Details <ArrowRight className="h-3.5 w-3.5" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {filtered.length === 0 && (
            <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <Waves className="mx-auto h-10 w-10 text-slate-300" />
              <p className="mt-3 text-sm font-medium text-slate-500">No results match your current filters.</p>
              <button onClick={() => { setActiveType("Semua"); setProvince("Semua"); setQuery(""); }} className="mt-3 text-xs font-bold uppercase tracking-wider text-[#D4AF37] hover:text-[#1B2E5E] transition-colors">
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
