import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import PPDB from "./pages/PPDB";
import Berita from "./pages/Berita";
import Galeri from "./pages/Galeri";
import Kontak from "./pages/Kontak";
import ProfilTentang from "./pages/ProfilTentang";
import StrukturOrganisasi from "./pages/StrukturOrganisasi";
import Kurikulum from "./pages/Kurikulum";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/ppdb" element={<PPDB />} />
          <Route path="/berita" element={<Berita />} />
          <Route path="/galeri" element={<Galeri />} />
          <Route path="/kontak" element={<Kontak />} />
          <Route path="/profil/tentang" element={<ProfilTentang />} />
          <Route path="/profil/visi-misi" element={<ProfilTentang />} />
          <Route path="/profil/struktur" element={<StrukturOrganisasi />} />
          <Route path="/profil/guru-staff" element={<ProfilTentang />} />
          <Route path="/akademik/kurikulum" element={<Kurikulum />} />
          <Route path="/akademik/kalender" element={<ProfilTentang />} />
          <Route path="/akademik/jadwal" element={<ProfilTentang />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
