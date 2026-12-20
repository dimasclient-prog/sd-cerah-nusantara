import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import { SchoolMockProvider } from "@/context/SchoolMockContext";
import Index from "./pages/Index";
import PPDB from "./pages/PPDB";
import Berita from "./pages/Berita";
import BeritaDetail from "./pages/BeritaDetail";
import Advertorial from "./pages/Advertorial";
import Galeri from "./pages/Galeri";
import Kontak from "./pages/Kontak";
import ProfilTentang from "./pages/ProfilTentang";
import VisiMisi from "./pages/VisiMisi";
import StrukturOrganisasi from "./pages/StrukturOrganisasi";
import GuruStaff from "./pages/GuruStaff";
import Kurikulum from "./pages/Kurikulum";
import KalenderAkademik from "./pages/KalenderAkademik";
import JadwalPelajaran from "./pages/JadwalPelajaran";
import ProgramDetail from "./pages/ProgramDetail";
import CustomPage from "./pages/CustomPage";
import Auth from "./pages/Auth";
import Dashboard from "./pages/admin/Dashboard";
import ManageNews from "./pages/admin/ManageNews";
import ManageGallery from "./pages/admin/ManageGallery";
import ManagePages from "./pages/admin/ManagePages";
import ManageMedia from "./pages/admin/ManageMedia";
import ManageMenu from "./pages/admin/ManageMenu";
import ManageUsers from "./pages/admin/ManageUsers";
import ManageSchoolData from "./pages/admin/ManageSchoolData";
import ManageActivities from "./pages/admin/ManageActivities";
import ManageHero from "./pages/admin/ManageHero";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <SchoolMockProvider>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/ppdb" element={<PPDB />} />
              <Route path="/berita" element={<Berita />} />
              <Route path="/berita/:slug" element={<BeritaDetail />} />
              <Route path="/advertorial" element={<Advertorial />} />
              <Route path="/advertorial/:slug" element={<BeritaDetail />} />
              <Route path="/galeri" element={<Galeri />} />
              <Route path="/kontak" element={<Kontak />} />
              <Route path="/profil/tentang" element={<ProfilTentang />} />
              <Route path="/profil/visi-misi" element={<VisiMisi />} />
              <Route path="/profil/struktur" element={<StrukturOrganisasi />} />
              <Route path="/profil/guru-staff" element={<GuruStaff />} />
              <Route path="/akademik/kurikulum" element={<Kurikulum />} />
              <Route path="/akademik/kalender" element={<KalenderAkademik />} />
              <Route path="/akademik/jadwal" element={<JadwalPelajaran />} />
              <Route path="/program/:slug" element={<ProgramDetail />} />
              <Route path="/halaman/:slug" element={<CustomPage />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/manage" element={<Dashboard />} />
              <Route path="/manage/berita" element={<ManageNews mode="news" />} />
              <Route path="/manage/advertorial" element={<ManageNews mode="advertorial" />} />
              <Route path="/manage/galeri" element={<ManageGallery />} />
              <Route path="/manage/halaman" element={<ManagePages />} />
              <Route path="/manage/hero" element={<ManageHero />} />
              <Route path="/manage/media" element={<ManageMedia />} />
              <Route path="/manage/menu" element={<ManageMenu />} />
              <Route path="/manage/pengguna" element={<ManageUsers />} />
              <Route path="/manage/data-sekolah" element={<ManageSchoolData />} />
              <Route path="/manage/kegiatan" element={<ManageActivities />} />
              <Route
                path="/manage/pengaturan"
                element={<Navigate to="/manage/data-sekolah" replace />}
              />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </SchoolMockProvider>
  </QueryClientProvider>
);

export default App;
