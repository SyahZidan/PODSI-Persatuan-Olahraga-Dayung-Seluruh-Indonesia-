import { Link } from "react-router";
import { ArrowRight, Activity, Medal, Trophy } from "lucide-react";
import { motion } from "motion/react";
import { athleteItems } from "../data/siteData";

const athletes = athleteItems.slice(0, 3);

export function AthletesSection() {
  return (
    <section className="relative overflow-hidden bg-[#1B2E5E] py-20 text-white">
      {/* Decorative patterns */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('https://images.unsplash.com/photo-1652017771620-94e53c9edd94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb3dpbmclMjByYWNlJTIwdGVhbXxlbnwxfHx8fDE3NzcyOTM1OTJ8MA&ixlib=rb-4.1.0&q=80&w=1080')] bg-cover bg-center" />
      <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-[#1B2E5E] to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#1B2E5E] to-transparent" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        
        <div className="mb-12 flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-xl space-y-3">
            <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.28em] text-[#D4AF37]">
              <div className="w-8 h-0.5 bg-[#D4AF37]" /> Profil Atlet Unggulan
            </span>
            <h2 className="font-['Bebas_Neue'] text-4xl tracking-wider text-white md:text-5xl">
              Pahlawan <span className="text-[#D4AF37]">Dayung</span> Indonesia
            </h2>
            <p className="text-base text-slate-300">
              Mengenal lebih dekat kiprah dan prestasi para atlet dayung terbaik yang telah mengharumkan nama bangsa di kancah nasional dan internasional.
            </p>
          </div>
          
          <Link 
            to="/atlet"
            className="shrink-0 border-b-2 border-transparent pb-1 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
          >
            Lihat Semua Atlet <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {athletes.map((athlete, i) => (
            <motion.div 
              key={athlete.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-800/50 backdrop-blur-sm transition-all duration-300 hover:border-[#D4AF37]/50"
            >
              {/* Image Container */}
              <div className="relative aspect-[5/6] overflow-hidden bg-gradient-to-b from-[#eaf3ff]/90 to-[#cfe1ff]/50">
                <img 
                  src={athlete.image} 
                  alt={athlete.name}
                  className="absolute inset-0 w-full h-full object-contain object-bottom px-4 pt-5 group-hover:scale-105 transition-transform duration-700 ease-out" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B2E5E] via-[#1B2E5E]/40 to-transparent" />
                
                {/* Medals Badge */}
                <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-[#D4AF37] px-3 py-1.5 text-[#1B2E5E] shadow-lg shadow-black/20">
                  <Medal className="w-4 h-4" />
                  <span className="text-sm font-bold tracking-wider">{athlete.medals} Medals</span>
                </div>

                {/* Content */}
                <div className="absolute inset-x-0 bottom-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex flex-wrap gap-2 mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                    <span className="px-2 py-1 bg-white/20 backdrop-blur-md rounded text-[10px] font-bold uppercase tracking-widest text-white">
                      {athlete.province}
                    </span>
                    <span className="px-2 py-1 bg-[#D4AF37]/20 backdrop-blur-md rounded text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] border border-[#D4AF37]/30">
                      {athlete.sport}
                    </span>
                  </div>
                  
                  <h3 className="mb-1 font-['Bebas_Neue'] text-3xl tracking-wider text-white drop-shadow-md md:text-4xl">
                    {athlete.name}
                  </h3>
                  
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/20">
                    <div className="flex items-center gap-2 text-sm text-slate-300 font-medium">
                      <Activity className="w-4 h-4 text-[#D4AF37]" />
                      Statistik Aktif
                    </div>
                    <Link 
                      to={`/atlet/${athlete.id}`}
                      className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#1B2E5E] transition-colors"
                    >
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
