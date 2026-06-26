import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";

export function NotFoundPage() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-slate-50 px-4">
      <div className="max-w-xl rounded-[28px] bg-white p-10 text-center shadow-xl shadow-slate-200/50 border border-slate-100">
        <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#D4AF37]">404</p>
        <h1 className="mt-4 font-['Bebas_Neue'] text-6xl tracking-wider text-[#1B2E5E]">Halaman Tidak Ditemukan</h1>
        <p className="mt-4 text-sm leading-relaxed text-slate-500">Tautan yang Anda buka belum tersedia atau sudah dipindahkan ke struktur halaman yang baru.</p>
        <Link to="/" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#1B2E5E] px-6 py-4 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#D4AF37] hover:text-[#1B2E5E]">
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}
