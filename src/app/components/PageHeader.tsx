import { Link } from "react-router";
import { ChevronRight, Home } from "lucide-react";
import { motion } from "motion/react";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: { label: string; path?: string }[];
  backgroundImage?: string;
}

export function PageHeader({ title, subtitle, breadcrumbs, backgroundImage }: PageHeaderProps) {
  return (
    <section className="relative bg-[#1B2E5E] overflow-hidden">
      {/* Background */}
      {backgroundImage && (
        <div className="absolute inset-0">
          <img src={backgroundImage} alt="" className="w-full h-full object-cover object-center opacity-20" />
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1B2E5E] via-[#1B2E5E]/95 to-[#1B2E5E]/80" />
      
      {/* Decorative elements */}
      <div className="absolute -top-32 -right-32 h-80 w-80 rounded-full bg-[#D4AF37]/10 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#D4AF37]/5 blur-3xl" />
      
      {/* Diagonal accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

      <div className="container mx-auto px-4 md:px-8 relative z-10 pt-28 pb-14 md:pt-32 md:pb-18">
        {/* Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <motion.nav 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-5 flex flex-wrap items-center gap-2 text-sm text-slate-300"
          >
            <Link to="/" className="hover:text-[#D4AF37] transition-colors flex items-center gap-1">
              <Home className="w-4 h-4" /> Home
            </Link>
            {breadcrumbs.map((crumb, i) => (
              <span key={i} className="flex items-center gap-2">
                <ChevronRight className="w-4 h-4 text-slate-500" />
                {crumb.path ? (
                  <Link to={crumb.path} className="hover:text-[#D4AF37] transition-colors">{crumb.label}</Link>
                ) : (
                  <span className="text-[#D4AF37] font-medium">{crumb.label}</span>
                )}
              </span>
            ))}
          </motion.nav>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <h1 className="mb-3 font-['Bebas_Neue'] text-4xl leading-[0.95] tracking-wider text-white md:text-6xl">
            {title}
          </h1>
          {subtitle && (
            <p className="max-w-xl text-base leading-relaxed text-slate-300 md:text-lg">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>

      {/* Bottom wave */}
      <svg className="absolute bottom-0 w-full text-slate-50" viewBox="0 0 1440 60" preserveAspectRatio="none">
        <path fill="currentColor" d="M0,60 L0,30 Q360,0 720,30 Q1080,60 1440,30 L1440,60 Z" />
      </svg>
    </section>
  );
}
