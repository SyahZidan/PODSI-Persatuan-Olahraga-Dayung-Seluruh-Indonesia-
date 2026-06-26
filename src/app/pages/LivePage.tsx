import { PlayCircle, Radio } from "lucide-react";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import { PageHeader } from "../components/PageHeader";
import { liveItems } from "../data/siteData";

function toEmbedUrl(url: string) {
  const videoId = url.split("v=")[1] ?? "dQw4w9WgXcQ";
  return `https://www.youtube.com/embed/${videoId}`;
}

export function LivePage() {
  const currentLive = liveItems.find((item) => item.isLive);
  const archives = liveItems.filter((item) => !item.isLive);

  return (
    <div className="flex flex-col">
      <PageHeader
        title="Live Streaming"
        subtitle="Pantau siaran langsung yang sedang berlangsung dan akses kembali arsip tayangan penting PODSI."
        breadcrumbs={[{ label: "Live Streaming" }]}
        backgroundImage="https://images.unsplash.com/photo-1501117251959-59533d62881e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
      />

      <section className="bg-slate-50 py-16">
        <div className="container mx-auto px-4 md:px-8">
          {currentLive && (
            <div className="overflow-hidden rounded-[28px] bg-[#081127] shadow-2xl shadow-[#081127]/20">
              <div className="flex flex-col gap-4 border-b border-white/10 px-8 py-6 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-red-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-red-300">
                    <Radio className="h-4 w-4" />
                    Sedang Berlangsung
                  </div>
                  <h2 className="mt-4 font-['Bebas_Neue'] text-4xl tracking-wider text-white">{currentLive.title}</h2>
                  <p className="mt-2 text-sm text-slate-300">{currentLive.description}</p>
                </div>
                <div className="text-sm text-slate-400">{format(currentLive.date, "dd MMMM yyyy", { locale: id })}</div>
              </div>
              <div className="aspect-video w-full">
                <iframe
                  title={currentLive.title}
                  src={toEmbedUrl(currentLive.youtubeUrl)}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          )}

          <div className="mt-12">
            <h2 className="font-['Bebas_Neue'] text-4xl tracking-wider text-[#1B2E5E]">Arsip Siaran</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {archives.map((item) => (
                <div key={item.id} className="overflow-hidden rounded-[24px] border border-slate-100 bg-white shadow-xl shadow-slate-200/50">
                  <div className="relative aspect-video overflow-hidden">
                    <img src={item.thumbnail} alt={item.title} className="h-full w-full object-cover" />
                    <div className="absolute inset-0 flex items-center justify-center bg-[#081127]/25">
                      <div className="rounded-full bg-white/90 p-4 text-[#1B2E5E]">
                        <PlayCircle className="h-8 w-8" />
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-500">{item.description}</p>
                    <p className="mt-4 text-xs font-medium uppercase tracking-wider text-slate-400">{format(item.date, "dd MMMM yyyy", { locale: id })}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
