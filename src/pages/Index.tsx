import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSlider } from "@/components/home/HeroSlider";
import { PPDBBanner } from "@/components/home/PPDBBanner";
import { ProgramBanners } from "@/components/home/ProgramBanners";
import { ExtracurricularSection } from "@/components/home/ExtracurricularSection";
import { NewsSection } from "@/components/home/NewsSection";
import { SchoolStats } from "@/components/home/SchoolStats";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { ContactCTA } from "@/components/home/ContactCTA";
import { PageGuard, PageCustomSection } from "@/components/PageGuard";

const Index = () => {
  return (
    <PageGuard path="/">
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

          {/* Extracurricular Cards */}
          <ExtracurricularSection />

          {/* News Section */}
          <NewsSection />

          {/* Gallery Preview */}
          <GalleryPreview />

          <PageCustomSection path="/" />

          {/* Contact CTA */}
          <ContactCTA />
        </main>

        <Footer />
      </div>
    </PageGuard>
  );
};

export default Index;
