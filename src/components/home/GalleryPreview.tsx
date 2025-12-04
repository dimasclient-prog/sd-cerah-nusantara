import { Link } from "react-router-dom";
import { ArrowRight, Images } from "lucide-react";

const galleryImages = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&h=400&fit=crop",
    alt: "Kegiatan Belajar Mengajar",
    category: "Kelas",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=600&h=400&fit=crop",
    alt: "Upacara Bendera",
    category: "Kegiatan",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&h=400&fit=crop",
    alt: "Penyerahan Piala",
    category: "Prestasi",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=600&h=400&fit=crop",
    alt: "Kegiatan Pramuka",
    category: "Ekstrakurikuler",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1588072432836-e10032774350?w=600&h=400&fit=crop",
    alt: "Pembelajaran di Laboratorium",
    category: "Kelas",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&h=400&fit=crop",
    alt: "Kegiatan Olahraga",
    category: "Kegiatan",
  },
];

export function GalleryPreview() {
  return (
    <section className="section-padding bg-muted/50">
      <div className="container-school">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 lg:mb-12">
          <div>
            <h2 className="section-title">Galeri Sekolah</h2>
            <p className="section-subtitle">
              Momen-momen berharga dari berbagai kegiatan sekolah
            </p>
          </div>
          <Link
            to="/galeri"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
          >
            Lihat Semua Foto
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 lg:gap-4">
          {galleryImages.map((image, index) => (
            <Link
              key={image.id}
              to="/galeri"
              className="group relative overflow-hidden rounded-xl lg:rounded-2xl aspect-[4/3] animate-scale-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <span className="text-sm text-background/80">{image.category}</span>
                  <h4 className="text-background font-medium">{image.alt}</h4>
                </div>
              </div>
              <div className="absolute top-3 right-3 w-8 h-8 bg-background/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Images className="w-4 h-4 text-background" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
