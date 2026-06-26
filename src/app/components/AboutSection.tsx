import { Link } from "react-router";
import { ArrowRight, Target, Navigation, Anchor } from "lucide-react";
import { motion } from "framer-motion";

export function AboutSection() {
  return (
    <section className="py-32 bg-white relative overflow-hidden">
      {/* Background Typography */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none z-0">
        <h2 className="font-['Bebas_Neue'] text-[15vw] md:text-[18vw] leading-none text-slate-50 tracking-widest select-none">
          INDONESIA
        </h2>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: Text Content (Col span 5) */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 space-y-8 lg:pr-8"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="w-12 h-0.5 bg-[#D4AF37]" />
                <span className="text-[#D4AF37] font-bold uppercase tracking-widest text-sm">Tentang PODSI</span>
              </div>
              <h2 className="font-['Bebas_Neue'] text-5xl md:text-6xl tracking-wider text-[#1B2E5E] leading-[1.1]">
                Nakhoda <span className="text-[#D4AF37]">Utama</span> <br/>Dayung Nusantara
              </h2>
            </div>
            
            <p className="text-lg text-slate-600 leading-relaxed">
              Persatuan Olahraga Dayung Seluruh Indonesia (PODSI) lebih dari sekadar organisasi. Kami adalah ekosistem yang menaungi ribuan talenta, pelatih, dan komunitas dari penjuru nusantara untuk meraih kejayaan di atas air.
            </p>

            <div className="flex flex-col gap-6 pt-4">
              <div className="flex gap-5 items-start group">
                <div className="w-14 h-14 rounded-none bg-slate-50 flex items-center justify-center shrink-0 border border-slate-200 group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37]/10 transition-colors">
                  <Target className="w-6 h-6 text-[#1B2E5E]" />
                </div>
                <div className="mt-1">
                  <h4 className="font-bold text-slate-900 mb-1 text-lg">Visi Juara</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">Membangun mentalitas pemenang dan mencetak medali emas di ajang kompetisi dunia.</p>
                </div>
              </div>
              <div className="flex gap-5 items-start group">
                <div className="w-14 h-14 rounded-none bg-slate-50 flex items-center justify-center shrink-0 border border-slate-200 group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37]/10 transition-colors">
                  <Navigation className="w-6 h-6 text-[#1B2E5E]" />
                </div>
                <div className="mt-1">
                  <h4 className="font-bold text-slate-900 mb-1 text-lg">Pembinaan Terstruktur</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">Sinergi antara pengurus pusat dan provinsi dalam menghadirkan program pelatihan berstandar elit.</p>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <Link 
                to="/tentang"
                className="group relative inline-flex items-center gap-4 px-8 py-4 bg-[#1B2E5E] text-white font-bold uppercase tracking-wider overflow-hidden rounded-none"
              >
                <div className="absolute inset-0 bg-[#D4AF37] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />
                <span className="relative z-10 group-hover:text-[#1B2E5E] transition-colors duration-500">Jelajahi Profil</span>
                <ArrowRight className="w-5 h-5 relative z-10 group-hover:text-[#1B2E5E] transition-colors duration-500 group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          {/* Right: Asymmetrical Image Collage (Col span 7) */}
          <div className="lg:col-span-7 relative mt-16 lg:mt-0 h-[500px] md:h-[650px] w-full">
            {/* Main Image */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="absolute top-0 right-0 w-[85%] h-[80%] z-10"
            >
              <div className="w-full h-full relative overflow-hidden group shadow-2xl">
                <div className="absolute inset-0 bg-[#1B2E5E]/40 mix-blend-multiply group-hover:opacity-0 transition-opacity duration-700 z-10" />
                <img 
                  src="https://images.unsplash.com/photo-1652017771620-94e53c9edd94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb3dpbmclMjByYWNlJTIwdGVhbXxlbnwxfHx8fDE3NzcyOTM1OTJ8MA&ixlib=rb-4.1.0&q=80&w=1080" 
                  alt="Atlet Dayung Indonesia" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 grayscale group-hover:grayscale-0"
                />
              </div>
            </motion.div>

            {/* Overlapping Small Image */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="absolute bottom-0 left-0 w-[60%] md:w-[50%] h-[45%] md:h-[50%] z-20 shadow-2xl border-[12px] border-white bg-slate-100"
            >
              <div className="w-full h-full relative overflow-hidden group">
                <img 
                  src="https://images.unsplash.com/photo-1544333323-0181b3127814?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxyb3dpbmclMjB0ZWFtfGVufDB8fHx8MTc3NzI5MzU5Mnww&ixlib=rb-4.1.0&q=80&w=800" 
                  alt="Latihan Regu Dayung" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                />
              </div>
            </motion.div>

            {/* Floating Stat Box */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute top-1/2 -right-4 md:-right-8 -translate-y-1/2 bg-[#1B2E5E] text-white p-6 md:p-8 z-30 shadow-2xl"
            >
              <Anchor className="w-8 h-8 md:w-10 md:h-10 text-[#D4AF37] mb-3 opacity-50" />
              <div className="font-['Bebas_Neue'] text-5xl md:text-6xl text-[#D4AF37] leading-none mb-1 md:mb-2">34+</div>
              <div className="text-xs md:text-sm uppercase tracking-widest font-bold text-slate-300">Pengprov</div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
