import { useState, useEffect } from "react";
import { X, PlayCircle } from "lucide-react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { liveItems } from "../data/siteData";

export function LivePopup() {
  const [isOpen, setIsOpen] = useState(false);
  const activeLive = liveItems.find((item) => item.isLive);

  useEffect(() => {
    if (!activeLive) return;
    // Only show once per session
    const hasSeenPopup = sessionStorage.getItem("podsi_live_popup_seen");
    if (!hasSeenPopup) {
      const timer = setTimeout(() => {
        setIsOpen(true);
        sessionStorage.setItem("podsi_live_popup_seen", "true");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  if (!activeLive) {
    return null;
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#1B2E5E]/60 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/20 flex items-center justify-center text-white hover:bg-black/40 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Thumbnail / Embed Preview */}
            <div className="relative w-full md:w-1/2 aspect-video md:aspect-auto bg-black">
              <img 
                src={activeLive.thumbnail} 
                alt="Live Stream Thumbnail" 
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/20 group cursor-pointer hover:bg-black/10 transition-colors">
                <div className="w-16 h-16 rounded-full bg-red-600 flex items-center justify-center text-white shadow-[0_0_20px_rgba(220,38,38,0.6)] animate-pulse">
                  <PlayCircle className="w-8 h-8 ml-1" />
                </div>
                <span className="bg-red-600 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-sm flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  Live Now
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-8 md:w-1/2 flex flex-col justify-center bg-white">
              <div className="space-y-4 mb-8">
                <span className="text-[#D4AF37] font-bold uppercase tracking-widest text-sm flex items-center gap-2">
                  <div className="w-6 h-0.5 bg-[#D4AF37]" /> Live Stream
                </span>
                <h3 className="font-['Bebas_Neue'] text-4xl tracking-wider text-[#1B2E5E] leading-[1.1]">
                  {activeLive.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {activeLive.description}
                </p>
              </div>

              <div className="space-y-3">
                <Link 
                  to="/live"
                  onClick={() => setIsOpen(false)}
                  className="w-full py-3.5 bg-red-600 hover:bg-red-700 text-white font-bold uppercase tracking-wider text-sm rounded-xl transition-colors shadow-lg shadow-red-600/20 text-center block"
                >
                  Watch Now
                </Link>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-full py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold uppercase tracking-wider text-sm rounded-xl transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
