import { useState, useCallback, useEffect } from "react";
import { Image, X, ChevronLeft, ChevronRight, Calendar as CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import { motion, AnimatePresence } from "motion/react";
import { PageHeader } from "../components/PageHeader";
import { galleryItems } from "../data/siteData";

export function GaleriPage() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = ["Semua", ...new Set(galleryItems.map((item) => item.category))];
  const filtered = galleryItems.filter((item) => activeCategory === "Semua" || item.category === activeCategory);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const goNext = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filtered.length);
  }, [lightboxIndex, filtered.length]);

  const goPrev = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length);
  }, [lightboxIndex, filtered.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, goNext, goPrev]);

  const currentItem = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <div className="flex flex-col">
      <PageHeader
        title="Galeri Foto"
        subtitle="Dokumentasi visual kegiatan, kompetisi, pembinaan, dan momen terbaik olahraga dayung Indonesia."
        breadcrumbs={[{ label: "Galeri" }]}
        backgroundImage="https://images.unsplash.com/photo-1590330813083-fc22d4b6a48c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
      />

      <section className="bg-slate-50 py-12">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mb-8 flex flex-wrap gap-2">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => { setActiveCategory(item); setLightboxIndex(null); }}
                className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all ${activeCategory === item ? "bg-[#1B2E5E] text-white shadow-lg shadow-[#1B2E5E]/20" : "bg-white text-slate-600 border border-slate-200 hover:border-[#D4AF37]"}`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="columns-1 gap-5 sm:columns-2 xl:columns-3">
            {filtered.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="mb-5 break-inside-avoid overflow-hidden rounded-2xl bg-white border border-slate-100 shadow-lg shadow-slate-200/40 group cursor-pointer"
                onClick={() => openLightbox(index)}
              >
                <div className="overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    style={{ aspectRatio: index % 3 === 0 ? "3/4" : index % 3 === 1 ? "4/3" : "1/1" }}
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-[#D4AF37]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#8d6b11]">{item.category}</span>
                    <span className="flex items-center gap-1 text-[10px] font-medium text-slate-400">
                      <CalendarIcon className="h-3 w-3" />
                      {format(item.date, "dd MMM yyyy", { locale: id })}
                    </span>
                  </div>
                  <h3 className="mt-3 text-sm font-bold text-slate-900 leading-snug">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-500 line-clamp-2">{item.caption}</p>
                  <div className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#1B2E5E] group-hover:text-[#D4AF37] transition-colors">
                    <Image className="h-3.5 w-3.5" />
                    View Photo
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Popup */}
      <AnimatePresence>
        {lightboxIndex !== null && currentItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
            onClick={closeLightbox}
          >
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Nav arrows */}
            <button
              onClick={(e) => { e.stopPropagation(); goPrev(); }}
              className="absolute left-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); goNext(); }}
              className="absolute right-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            {/* Image + Caption */}
            <motion.div
              key={currentItem.id}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.25 }}
              className="flex max-h-[90vh] max-w-5xl flex-col items-center gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={currentItem.image}
                alt={currentItem.title}
                className="max-h-[65vh] w-auto rounded-2xl object-contain shadow-2xl"
              />
              <div className="w-full max-w-xl text-center">
                <div className="flex items-center justify-center gap-3">
                  <span className="rounded-full bg-[#D4AF37]/20 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#D4AF37]">{currentItem.category}</span>
                  <span className="text-xs text-white/50">{format(currentItem.date, "dd MMMM yyyy", { locale: id })}</span>
                </div>
                <h3 className="mt-2 text-lg font-bold text-white">{currentItem.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{currentItem.caption}</p>
                <p className="mt-3 text-xs text-white/40">{lightboxIndex + 1} / {filtered.length}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
