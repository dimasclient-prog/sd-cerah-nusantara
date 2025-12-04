import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSlider } from "@/components/home/HeroSlider";
import { PPDBBanner } from "@/components/home/PPDBBanner";
import { ProgramBanners } from "@/components/home/ProgramBanners";
import { NewsSection } from "@/components/home/NewsSection";
import { SchoolStats } from "@/components/home/SchoolStats";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { ContactCTA } from "@/components/home/ContactCTA";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Slider */}
        <HeroSlider />
        
        {/* PPDB Banner */}
        <PPDBBanner />
        
        {/* School Statistics */}
        <SchoolStats />
        
        {/* Program Banners */}
        <ProgramBanners />
        
        {/* News Section */}
        <NewsSection />
        
        {/* Gallery Preview */}
        <GalleryPreview />
        
        {/* Contact CTA */}
        <ContactCTA />
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
