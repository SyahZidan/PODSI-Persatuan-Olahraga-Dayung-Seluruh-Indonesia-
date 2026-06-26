import { Link } from "react-router";
import { ArrowRight, Image as ImageIcon } from "lucide-react";
import { motion } from "motion/react";
import { galleryItems } from "../data/siteData";

const photos = [
  { id: 1, url: galleryItems[0].image, span: "col-span-2 row-span-2" },
  { id: 2, url: galleryItems[1].image, span: "col-span-1 row-span-1" },
  { id: 3, url: galleryItems[2].image, span: "col-span-1 row-span-1" },
  { id: 4, url: galleryItems[3].image, span: "col-span-2 row-span-1 md:col-span-1 md:row-span-2" },
  { id: 5, url: galleryItems[4].image, span: "col-span-1 row-span-1" },
];

export function GallerySection() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        
        <div className="text-center mb-16 space-y-4">
          <span className="text-[#D4AF37] font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-2">
            <div className="w-8 h-0.5 bg-[#D4AF37]" /> Galeri Foto
          </span>
          <h2 className="font-['Bebas_Neue'] text-5xl md:text-6xl tracking-wider text-[#1B2E5E]">
            Momen <span className="text-[#D4AF37]">Terbaik</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Kumpulan momen bersejarah dan perjuangan para atlet dayung Indonesia di berbagai ajang kompetisi.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[150px] md:auto-rows-[200px]">
          {photos.map((photo, i) => (
            <motion.div 
              key={photo.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer ${photo.span}`}
            >
              <img 
                src={photo.url} 
                alt="Galeri PODSI" 
                className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-[#1B2E5E]/0 group-hover:bg-[#1B2E5E]/40 transition-colors duration-300 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 group-hover:scale-100 scale-50 transition-all duration-300">
                  <ImageIcon className="w-5 h-5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link 
            to="/galeri"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-slate-100 hover:bg-[#1B2E5E] text-[#1B2E5E] hover:text-white font-bold uppercase tracking-wider transition-all duration-300 rounded-lg shadow-sm"
          >
            Lihat Semua Foto <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

      </div>
    </section>
  );
}
