import { Outlet } from "react-router";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { LivePopup } from "./components/LivePopup";

export function RootLayout() {
  return (
    <div className="min-h-screen flex flex-col font-['Plus_Jakarta_Sans',sans-serif] bg-slate-50 text-slate-900">
      <Navbar />
      <LivePopup />
      <main className="flex-grow pt-[5.1rem]">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
