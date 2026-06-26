import { motion } from "motion/react";
import logoPodsi from "../../imports/logo_podsi.png";

const sponsors = [
  "KEMENPORA",
  "KONI",
  "KORMI",
  "JASA MARGA",
  "JASA TIRTA II",
  "PELINDO"
];

export function SponsorsMarquee() {
  return (
    <section className="py-12 bg-white border-b border-slate-100 overflow-hidden relative">
      <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-white to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-white to-transparent z-10" />
      
      <div className="container mx-auto px-4 md:px-8 mb-6 text-center">
        <span className="text-slate-400 font-bold uppercase tracking-widest text-xs">Didukung Oleh Mitra & Sponsor</span>
      </div>

      <div className="flex whitespace-nowrap overflow-hidden py-4">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            duration: 20,
            ease: "linear",
          }}
          className="flex items-center gap-16 md:gap-24 pl-8"
        >
          {/* Duplicate the array to create a seamless loop */}
          {[...sponsors, ...sponsors, ...sponsors].map((sponsor, idx) => (
            <div 
              key={idx} 
              className="flex items-center gap-3 grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300"
            >
              <img 
                src={logoPodsi} 
                alt="Logo" 
                className="h-10 w-auto object-contain opacity-50"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <span className="font-['Bebas_Neue'] text-3xl tracking-wider text-slate-800">
                {sponsor}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
