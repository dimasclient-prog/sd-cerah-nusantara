import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSchoolMock } from "@/context/SchoolMockContext";
import { SchoolImage } from "@/components/SchoolImage";
import { PageGuard, PageCustomSection } from "@/components/PageGuard";
import { usePageMeta } from "@/hooks/usePageMeta";

const Galeri = () => {
  const { gallery } = useSchoolMock();
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);
  const { title, description } = usePageMeta(
    "/galeri",
    "Galeri Sekolah",
    "Momen-momen berharga dari kegiatan pembelajaran dan ekstrakurikuler"
  );

  const publishedGallery = gallery.filter((img) => img.is_published);
  const categories = [
    "Semua",
    ...Array.from(new Set(publishedGallery.map((img) => img.category))),
  ];

  const filteredImages = publishedGallery.filter(
    (img) => activeCategory === "Semua" || img.category === activeCategory
  );

  const openLightbox = (index: number) => {
    setCurrentImage(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % filteredImages.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + filteredImages.length) % filteredImages.length);
  };

  return (
    <PageGuard path="/galeri">
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          <section className="bg-gradient-hero py-14 lg:py-20">
            <div className="container-school">
              <div className="max-w-2xl mx-auto text-center">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                  {title}
                </h1>
                <p className="text-lg text-blue-100">{description}</p>
              </div>
            </div>
          </section>

        <section className="py-6 border-b border-border bg-card">
          <div className="container-school flex justify-center">
            <div className="flex flex-wrap justify-center gap-1.5 p-1 bg-muted rounded-lg">
              {categories.map((category) => (
                <button
                  type="button"
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    "px-4 py-1.5 rounded-md text-sm font-medium transition-colors whitespace-nowrap shrink-0",
                    activeCategory === category
                      ? "bg-card text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-school">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredImages.map((image, index) => (
                <button
                  type="button"
                  key={image.id}
                  onClick={() => openLightbox(index)}
                  className="group relative overflow-hidden rounded-xl aspect-[4/3] border border-border bg-card text-left"
                >
                  <SchoolImage
                    src={image.image_url}
                    alt={image.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end">
                    <div className="p-4">
                      <span className="text-xs text-blue-200">{image.category}</span>
                      <h4 className="text-white font-semibold text-sm">{image.title}</h4>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {lightboxOpen && filteredImages[currentImage] && (
          <div
            className="fixed inset-0 z-50 bg-slate-950/90 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute top-4 right-4 w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              aria-label="Tutup pratinjau"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              aria-label="Foto sebelumnya"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
              <SchoolImage
                src={filteredImages[currentImage].image_url}
                alt={filteredImages[currentImage].title}
                className="w-full max-h-[75vh] object-contain rounded-xl"
              />
              <div className="text-center mt-4 text-white">
                <p className="text-xs text-blue-200 mb-1">
                  {filteredImages[currentImage].category}
                </p>
                <h3 className="text-lg font-semibold">{filteredImages[currentImage].title}</h3>
                {filteredImages[currentImage].description && (
                  <p className="text-sm text-slate-300 mt-1">
                    {filteredImages[currentImage].description}
                  </p>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              aria-label="Foto berikutnya"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        )}
        <PageCustomSection path="/galeri" />
      </main>

      <Footer />
    </div>
    </PageGuard>
  );
};

export default Galeri;
