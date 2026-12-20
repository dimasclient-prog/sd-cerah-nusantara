import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useSchoolMock } from "@/context/SchoolMockContext";
import { SchoolImage } from "@/components/SchoolImage";

export function GalleryPreview() {
  const { gallery } = useSchoolMock();
  const visibleImages = gallery.filter((img) => img.is_published).slice(0, 6);

  return (
    <section className="section-padding bg-background">
      <div className="container-school">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <h2 className="section-title">Galeri Sekolah</h2>
            <p className="section-subtitle">
              Dokumentasi kegiatan belajar, prestasi, dan ekstrakurikuler siswa
            </p>
          </div>
          <Link
            to="/galeri"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all whitespace-nowrap shrink-0"
          >
            Lihat Semua Foto
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {visibleImages.map((image) => (
            <Link
              key={image.id}
              to="/galeri"
              className="group relative overflow-hidden rounded-xl aspect-[4/3] border border-border bg-card"
            >
              <SchoolImage
                src={image.image_url}
                alt={image.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end">
                <div className="p-4">
                  <p className="text-xs text-blue-200 mb-0.5">{image.category}</p>
                  <h4 className="text-white font-semibold text-sm line-clamp-1">{image.title}</h4>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
