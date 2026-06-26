import { createBrowserRouter } from "react-router";
import { RootLayout } from "./RootLayout";
import { Home } from "./pages/Home";
import { BeritaPage } from "./pages/BeritaPage";
import { BeritaDetailPage } from "./pages/BeritaDetailPage";
import { EventPage } from "./pages/EventPage";
import { EventDetailPage } from "./pages/EventDetailPage";
import { TentangPage } from "./pages/TentangPage";
import { KontakPage } from "./pages/KontakPage";
import { JadwalPage } from "./pages/JadwalPage";
import { AtletPage } from "./pages/AtletPage";
import { AthleteDetailPage } from "./pages/AthleteDetailPage";
import { HasilPage } from "./pages/HasilPage";
import { GaleriPage } from "./pages/GaleriPage";
import { LivePage } from "./pages/LivePage";
import { InfoDayungPage } from "./pages/InfoDayungPage";
import { InfoDayungDetailPage } from "./pages/InfoDayungDetailPage";
import { NotFoundPage } from "./pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      { path: "berita", Component: BeritaPage },
      { path: "berita/:slug", Component: BeritaDetailPage },
      { path: "event", Component: EventPage },
      { path: "event/:id", Component: EventDetailPage },
      { path: "tentang", Component: TentangPage },
      { path: "kontak", Component: KontakPage },
      { path: "jadwal", Component: JadwalPage },
      { path: "atlet", Component: AtletPage },
      { path: "atlet/:id", Component: AthleteDetailPage },
      { path: "hasil", Component: HasilPage },
      { path: "galeri", Component: GaleriPage },
      { path: "live", Component: LivePage },
      { path: "info", Component: InfoDayungPage },
      { path: "info/:id", Component: InfoDayungDetailPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);
