import { Link, useParams } from "react-router";
import { ArrowLeft, Clock, ExternalLink, MapPin, Phone, Star, Tag } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { LeafletMap } from "../components/LeafletMap";
import { directoryItems } from "../data/siteData";

export function InfoDayungDetailPage() {
  const { id: routeId } = useParams();
  const item = directoryItems.find((d) => String(d.id) === routeId) ?? directoryItems[0];

  return (
    <div className="flex flex-col">
      <PageHeader
        title={item.name}
        subtitle={item.description}
        breadcrumbs={[{ label: "Know More", path: "/info" }, { label: item.name }]}
        backgroundImage={item.image}
      />

      <section className="bg-slate-50 py-12">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
            {/* Main Content */}
            <div className="space-y-6">
              <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <div className="aspect-[16/8] overflow-hidden">
                  <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="rounded-full bg-[#D4AF37]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#8d6b11]">{item.type}</span>
                    {item.specialties.map((tag) => (
                      <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">{tag}</span>
                    ))}
                  </div>

                  <h2 className="font-['Bebas_Neue'] text-3xl tracking-wider text-[#1B2E5E]">{item.name}</h2>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                      <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                        <MapPin className="h-4 w-4 text-[#D4AF37]" />
                        Location
                      </div>
                      <p className="mt-2 text-sm text-slate-500">{item.city}, {item.province}</p>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                      <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                        <Phone className="h-4 w-4 text-[#D4AF37]" />
                        Contact
                      </div>
                      <p className="mt-2 text-sm text-slate-500">{item.contact}</p>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                      <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                        <Clock className="h-4 w-4 text-[#D4AF37]" />
                        Operating Hours
                      </div>
                      <p className="mt-2 text-sm text-slate-500">{item.hours}</p>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                      <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                        <Tag className="h-4 w-4 text-[#D4AF37]" />
                        Category
                      </div>
                      <p className="mt-2 text-sm text-slate-500">{item.type}</p>
                    </div>
                  </div>

                  <div className="mt-6">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-[#1B2E5E]">Specialties</h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {item.specialties.map((spec) => (
                        <div key={spec} className="flex items-center gap-2 rounded-xl bg-[#112b56] px-4 py-2.5 text-sm text-white">
                          <Star className="h-3.5 w-3.5 text-[#D4AF37]" />
                          {spec}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </article>

              <Link
                to="/info"
                className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#1B2E5E] transition-colors hover:text-[#D4AF37]"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Directory
              </Link>
            </div>

            {/* Sidebar: Map + Related */}
            <div className="space-y-6">
              <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <div className="border-b border-slate-200 px-5 py-4">
                  <h3 className="font-['Bebas_Neue'] text-2xl tracking-wider text-[#1B2E5E]">Location Map</h3>
                  <p className="mt-1 text-xs text-slate-500">Interactive map for navigation and orientation.</p>
                </div>
                <LeafletMap lat={item.mapsLat} lng={item.mapsLng} name={item.name} />
                <div className="p-4">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.mapQuery)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#1B2E5E] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#D4AF37] hover:text-[#1B2E5E]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Open in Google Maps
                  </a>
                </div>
              </section>

              <section className="rounded-2xl bg-[#112b56] p-5 text-white">
                <h3 className="font-['Bebas_Neue'] text-2xl tracking-wider">Quick Info</h3>
                <div className="mt-4 space-y-3 text-sm text-slate-200">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 text-[#D4AF37]" />
                    <span>{item.city}, {item.province}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-[#D4AF37]" />
                    <span>{item.contact}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="h-4 w-4 text-[#D4AF37]" />
                    <span>{item.hours}</span>
                  </div>
                </div>
              </section>

              {/* Related Items */}
              <section className="rounded-2xl border border-slate-200 bg-white p-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#D4AF37]">Related</p>
                <div className="mt-4 space-y-3">
                  {directoryItems
                    .filter((d) => d.id !== item.id && (d.type === item.type || d.province === item.province))
                    .slice(0, 3)
                    .map((rel) => (
                      <Link
                        key={rel.id}
                        to={`/info/${rel.id}`}
                        className="block rounded-xl border border-slate-200 p-3 transition-colors hover:border-[#D4AF37]/30 hover:bg-slate-50"
                      >
                        <div className="flex items-center gap-3">
                          <img src={rel.image} alt={rel.name} className="h-12 w-12 rounded-lg object-cover" />
                          <div>
                            <p className="text-xs font-bold text-slate-900">{rel.name}</p>
                            <p className="text-[10px] text-slate-500">{rel.city}, {rel.province}</p>
                          </div>
                        </div>
                      </Link>
                    ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
