import { Link } from "react-router";
import { Facebook, Instagram, Twitter, Youtube, MapPin, Mail, Phone } from "lucide-react";
import logoPodsi from "../../imports/logo_podsi.png";

export function Footer() {
  return (
    <footer className="bg-[#1B2E5E] text-white pt-16 pb-8 border-t border-[#D4AF37]/20">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-3">
              <img 
                src={logoPodsi} 
                alt="PODSI Logo" 
                className="h-14 w-auto object-contain bg-white/10 rounded-lg p-2" 
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <div className="flex flex-col items-start">
                <span className="font-['Bebas_Neue'] text-3xl leading-none tracking-wider text-white">PODSI</span>
                <span className="text-[10px] uppercase font-bold text-[#D4AF37] tracking-widest">Indonesia Rowing</span>
              </div>
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed">
              Persatuan Olahraga Dayung Seluruh Indonesia (PODSI) is the national federation for rowing and paddling sports in Indonesia.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#1B2E5E] transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#1B2E5E] transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#1B2E5E] transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#1B2E5E] transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-['Bebas_Neue'] text-2xl tracking-wider text-[#D4AF37] mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm text-slate-300">
              <li><Link to="/tentang" className="hover:text-white transition-colors">About PODSI</Link></li>
              <li><Link to="/berita" className="hover:text-white transition-colors">Latest News</Link></li>
              <li><Link to="/jadwal" className="hover:text-white transition-colors">Competition Calendar</Link></li>
              <li><Link to="/hasil" className="hover:text-white transition-colors">Results</Link></li>
              <li><Link to="/atlet" className="hover:text-white transition-colors">Athletes</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-['Bebas_Neue'] text-2xl tracking-wider text-[#D4AF37] mb-6">Disciplines</h4>
            <ul className="space-y-3 text-sm text-slate-300">
              <li><Link to="/tentang" className="hover:text-white transition-colors">Rowing</Link></li>
              <li><Link to="/tentang" className="hover:text-white transition-colors">Canoeing Slalom</Link></li>
              <li><Link to="/tentang" className="hover:text-white transition-colors">Canoeing Flatwater</Link></li>
              <li><Link to="/tentang" className="hover:text-white transition-colors">Dragon Boat</Link></li>
              <li><Link to="/tentang" className="hover:text-white transition-colors">Stand Up Paddle</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-['Bebas_Neue'] text-2xl tracking-wider text-[#D4AF37] mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>Jl. Gerbang Pemuda No.3, RT.1/RW.3, Gelora, Kecamatan Tanah Abang, Kota Jakarta Pusat, Daerah Khusus Ibukota Jakarta 10270</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#D4AF37] shrink-0" />
                <span>+62 21 1234 5678</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#D4AF37] shrink-0" />
                <span>info@podsi.or.id</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 text-center flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} Persatuan Olahraga Dayung Seluruh Indonesia. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="/privasi" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/syarat" className="hover:text-white transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
