import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  category: string;
}

const galleryImages: GalleryImage[] = [
  { id: 1, src: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&h=600&fit=crop", alt: "Kegiatan Belajar Mengajar", category: "Kelas" },
  { id: 2, src: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=800&h=600&fit=crop", alt: "Upacara Bendera", category: "Kegiatan" },
  { id: 3, src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&h=600&fit=crop", alt: "Penyerahan Piala", category: "Prestasi" },
  { id: 4, src: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=800&h=600&fit=crop", alt: "Kegiatan Pramuka", category: "Kegiatan" },
  { id: 5, src: "https://images.unsplash.com/photo-1588072432836-e10032774350?w=800&h=600&fit=crop", alt: "Pembelajaran di Lab", category: "Kelas" },
  { id: 6, src: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800&h=600&fit=crop", alt: "Kegiatan Olahraga", category: "Kegiatan" },
  { id: 7, src: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=600&fit=crop", alt: "Perpustakaan Sekolah", category: "Kelas" },
  { id: 8, src: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800&h=600&fit=crop", alt: "Hari Guru", category: "Kegiatan" },
  { id: 9, src: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=800&h=600&fit=crop", alt: "Lomba Menari", category: "Prestasi" },
  { id: 10, src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop", alt: "Gedung Sekolah", category: "Kelas" },
  { id: 11, src: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&h=600&fit=crop", alt: "Belajar di Perpustakaan", category: "Kelas" },
  { id: 12, src: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=600&fit=crop", alt: "Ujian Sekolah", category: "Kegiatan" },
];

const categories = ["Semua", "Kelas", "Kegiatan", "Prestasi"];

const Galeri = () => {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  const filteredImages = galleryImages.filter(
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
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-hero py-16 lg:py-20">
          <div className="container-school">
            <div className="max-w-2xl mx-auto text-center">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-background mb-4">
                Galeri Sekolah
              </h1>
              <p className="text-lg text-background/90">
                Momen-momen berharga dari berbagai kegiatan sekolah
              </p>
            </div>
          </div>
        </section>

        {/* Filter Section */}
        <section className="py-8 border-b border-border bg-card">
          <div className="container-school">
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    "px-5 py-2.5 rounded-lg text-sm font-medium transition-all",
                    activeCategory === category
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  )}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="section-padding">
          <div className="container-school">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 lg:gap-4">
              {filteredImages.map((image, index) => (
                <button
                  key={image.id}
                  onClick={() => openLightbox(index)}
                  className="group relative overflow-hidden rounded-xl lg:rounded-2xl aspect-square animate-scale-in"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <span className="text-xs text-background/80">{image.category}</span>
                      <h4 className="text-background font-medium text-sm">{image.alt}</h4>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Lightbox */}
        {lightboxOpen && (
          <div className="fixed inset-0 z-50 bg-foreground/95 flex items-center justify-center animate-fade-in">
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 w-10 h-10 bg-background/10 rounded-full flex items-center justify-center text-background hover:bg-background/20 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            
            <button
              onClick={prevImage}
              className="absolute left-4 w-12 h-12 bg-background/10 rounded-full flex items-center justify-center text-background hover:bg-background/20 transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            
            <button
              onClick={nextImage}
              className="absolute right-4 w-12 h-12 bg-background/10 rounded-full flex items-center justify-center text-background hover:bg-background/20 transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
            
            <div className="max-w-4xl max-h-[80vh] px-4">
              <img
                src={filteredImages[currentImage].src}
                alt={filteredImages[currentImage].alt}
                className="max-w-full max-h-[70vh] object-contain rounded-lg"
              />
              <div className="text-center mt-4">
                <p className="text-background font-medium">{filteredImages[currentImage].alt}</p>
                <p className="text-background/60 text-sm">{filteredImages[currentImage].category}</p>
              </div>
            </div>
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  );
};

export default Galeri;
