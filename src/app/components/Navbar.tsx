import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import logoPodsi from "../../imports/logo_podsi.png";
import navCrestOverlay from "../../imports/nav-crest-overlay.png";
import { liveItems } from "../data/siteData";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isCrestDismissed, setIsCrestDismissed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const location = useLocation();

  const isLive = liveItems.some((item) => item.isLive);

  useEffect(() => {
    const crestThreshold = 130;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 20);
      setIsCrestDismissed(currentScrollY > crestThreshold);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "News", path: "/berita" },
    { label: "Events", path: "/event" },
    { label: "About PODSI", path: "/tentang" },
    { label: "Contact", path: "/kontak" },
  ];

  const moreLinks = [
    { label: "Competition Calendar", path: "/jadwal" },
    { label: "Athletes", path: "/atlet" },
    { label: "Results", path: "/hasil" },
    { label: "Gallery", path: "/galeri" },
    { label: "Live Stream", path: "/live" },
    { label: "Know More", path: "/info" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300 font-medium text-[15px]",
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm text-slate-900 py-3"
          : "bg-white text-slate-900 py-4"
      )}
    >
      <div className="w-full px-4 md:px-8 lg:px-[5.75rem]">
        <div className="flex items-center justify-between">
          {/* Logo Placeholder */}
          <Link to="/" className="relative flex items-center gap-3 overflow-visible">
            <img 
              src={logoPodsi} 
              alt="PODSI Logo" 
              className="h-10 md:h-12 w-auto object-contain drop-shadow-sm" 
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.nextElementSibling?.classList.remove('hidden');
              }}
            />
            <div className="hidden flex-col items-start">
              <span className="font-['Bebas_Neue'] text-3xl leading-none tracking-wider text-[#1B2E5E]">PODSI</span>
              <span className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">Dayung Indonesia</span>
            </div>

            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute left-[-5.75rem] top-[-1.85rem] z-10 hidden origin-top-left lg:block"
              initial={{ y: -220, opacity: 0, scale: 0.94 }}
              animate={
                isCrestDismissed
                  ? { y: -220, opacity: 0, scale: 0.94 }
                  : { y: 0, opacity: 1, scale: 1 }
              }
              transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src={navCrestOverlay}
                alt=""
                className="w-[30rem] max-w-none object-contain drop-shadow-[0_18px_34px_rgba(8,17,39,0.18)]"
              />
            </motion.div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "hover:text-[#D4AF37] transition-colors relative group",
                  location.pathname === link.path && "text-[#1B2E5E] font-semibold"
                )}
              >
                {link.label}
                {location.pathname === link.path && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute -bottom-2 inset-x-0 h-0.5 bg-[#D4AF37]"
                  />
                )}
              </Link>
            ))}

            {/* Dropdown More */}
            <div 
              className="relative"
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <button className="flex items-center gap-1 hover:text-[#D4AF37] transition-colors py-2">
                More <ChevronDown className="w-4 h-4" />
                {isLive && (
                  <Link
                    to="/live"
                    onClick={(e) => e.stopPropagation()}
                    className="ml-2 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-red-100 text-red-600 text-[10px] font-bold uppercase tracking-wider animate-pulse hover:bg-red-200 transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-red-600"></span>
                    Live
                  </Link>
                )}
              </button>
              
              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full right-0 w-48 bg-white shadow-xl rounded-xl border border-slate-100 overflow-hidden py-1"
                  >
                    {moreLinks.map((link) => (
                      <Link
                        key={link.path}
                        to={link.path}
                        className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-[#1B2E5E] transition-colors"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-slate-700 hover:text-[#1B2E5E]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="font-medium text-slate-800"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="h-px bg-slate-100 w-full" />
              {moreLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="font-medium text-slate-600"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
