import { useState, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { motion, AnimatePresence } from "motion/react";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const slides = [
  {
    image: "https://images.unsplash.com/photo-1652017771620-94e53c9edd94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb3dpbmclMjByYWNlJTIwdGVhbXxlbnwxfHx8fDE3NzcyOTM1OTJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Kejuaraan Nasional Dayung 2025",
    subtitle: "Saksikan perjuangan atlet terbaik dari seluruh nusantara memperebutkan gelar juara nasional di Waduk Jatiluhur.",
    tag: "Event Terkini",
    link: "/event"
  },
  {
    image: "https://images.unsplash.com/photo-1771616555335-a83c5b2fe682?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW5vZSUyMGNvbXBldGl0aW9ufGVufDF8fHx8MTc3NzI5MzU5Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Tim Dayung Putra Sapu Bersih Podium",
    subtitle: "Prestasi gemilang diraih tim dayung putra di ajang internasional membuktikan dominasi Indonesia.",
    tag: "Berita",
    link: "/berita"
  },
  {
    image: "https://images.unsplash.com/photo-1590330813083-fc22d4b6a48c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmFnb24lMjBib2F0JTIwZmVzdGl2YWx8ZW58MXx8fHwxNzc3MjkzNTkyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Mengenal Dragon Boat Lebih Dekat",
    subtitle: "Olahraga tim yang makin populer di Indonesia dengan sejarah panjang dan semangat gotong royong.",
    tag: "Artikel",
    link: "/tentang"
  },
  {
    image: "https://images.unsplash.com/photo-1625795893666-a67ceb0b0595?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFuZCUyMHVwJTIwcGFkZGxlJTIwYm9hcmR8ZW58MXx8fHwxNzc3MjkzNTkyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Persiapan Stand Up Paddle PON 2025",
    subtitle: "Para atlet Stand Up Paddle bersiap menghadapi Pekan Olahraga Nasional 2025 di Aceh.",
    tag: "Persiapan PON",
    link: "/berita"
  }
];

export function HeroSlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 40 });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index: number) => emblaApi && emblaApi.scrollTo(index), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi, setSelectedIndex]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);

    const interval = setInterval(() => {
      emblaApi.scrollNext();
    }, 6000);

    return () => clearInterval(interval);
  }, [emblaApi, onSelect]);

  return (
    <div className="relative h-[74vh] min-h-[520px] w-full overflow-hidden bg-[#1B2E5E]">
      <div className="absolute inset-0 z-0" ref={emblaRef}>
        <div className="flex h-full touch-pan-y">
          {slides.map((slide, index) => (
            <div key={index} className="relative flex-[0_0_100%] min-w-0 h-full">
              <img 
                src={slide.image} 
                alt={slide.title} 
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B2E5E] via-[#1B2E5E]/60 to-transparent" />
              
              <div className="absolute inset-0 flex items-center">
                <div className="container mx-auto px-4 md:px-10 pt-18">
                  <div className="max-w-2xl">
                    <AnimatePresence mode="wait">
                      {selectedIndex === index && (
                        <motion.div
                          initial={{ opacity: 0, y: 30 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -30 }}
                          transition={{ duration: 0.7, ease: "easeOut" }}
                          className="space-y-5"
                        >
                          <span className="inline-block px-4 py-1.5 rounded-full bg-[#D4AF37] text-[#1B2E5E] font-bold text-xs uppercase tracking-widest">
                            {slide.tag}
                          </span>
                          <h1 className="font-['Bebas_Neue'] text-3xl leading-[1.05] tracking-wider text-white drop-shadow-lg md:text-4xl lg:text-5xl">
                            {slide.title}
                          </h1>
                          <p className="max-w-lg text-sm font-medium leading-relaxed text-slate-200 drop-shadow-md md:text-base">
                            {slide.subtitle}
                          </p>
                          <div className="pt-4">
                            <Link 
                              to={slide.link} 
                              className="inline-flex items-center gap-2 rounded-sm bg-[#D4AF37] px-6 py-3 text-sm font-bold uppercase tracking-wider text-[#1B2E5E] transition-colors hover:bg-white"
                            >
                              Read More
                              <ChevronRight className="w-5 h-5" />
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation controls */}
      <div className="absolute inset-x-0 bottom-8 z-10 lg:bottom-10">
        <div className="container mx-auto flex items-center justify-between px-4 md:px-10">
          <div className="flex items-center gap-3">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollTo(index)}
                className={cn(
                  "transition-all duration-300 rounded-full",
                  selectedIndex === index 
                    ? "w-10 h-2 bg-[#D4AF37]" 
                    : "w-2 h-2 bg-white/40 hover:bg-white/70"
                )}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={scrollPrev}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-[#D4AF37] hover:text-[#1B2E5E]"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button 
              onClick={scrollNext}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-[#D4AF37] hover:text-[#1B2E5E]"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
