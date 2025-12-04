import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface Slide {
  id: number;
  image: string;
  title: string;
  subtitle: string;
}

const slides: Slide[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1600&h=800&fit=crop",
    title: "Selamat Datang di SD Negeri 1",
    subtitle: "Mendidik dengan Hati, Membangun Generasi Unggul",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=1600&h=800&fit=crop",
    title: "Pendidikan Berkualitas",
    subtitle: "Membentuk Karakter dan Prestasi Siswa",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1600&h=800&fit=crop",
    title: "Fasilitas Modern",
    subtitle: "Lingkungan Belajar yang Nyaman dan Aman",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=1600&h=800&fit=crop",
    title: "Kegiatan Ekstrakurikuler",
    subtitle: "Mengembangkan Bakat dan Minat Siswa",
  },
];

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback((index: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide(index);
    setTimeout(() => setIsAnimating(false), 500);
  }, [isAnimating]);

  const nextSlide = useCallback(() => {
    goToSlide((currentSlide + 1) % slides.length);
  }, [currentSlide, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide((currentSlide - 1 + slides.length) % slides.length);
  }, [currentSlide, goToSlide]);

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section className="relative h-[400px] sm:h-[500px] lg:h-[600px] overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={cn(
            "absolute inset-0 transition-all duration-700 ease-in-out",
            index === currentSlide ? "opacity-100 scale-100" : "opacity-0 scale-105"
          )}
        >
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
          </div>

          {/* Content */}
          <div className="relative h-full container-school flex items-center">
            <div className="max-w-2xl">
              <h1
                className={cn(
                  "text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-background mb-4 lg:mb-6 leading-tight",
                  index === currentSlide && "animate-slide-up"
                )}
              >
                {slide.title}
              </h1>
              <p
                className={cn(
                  "text-lg sm:text-xl lg:text-2xl text-background/90 mb-6 lg:mb-8",
                  index === currentSlide && "animate-slide-up animation-delay-200"
                )}
              >
                {slide.subtitle}
              </p>
              <div
                className={cn(
                  "flex flex-col sm:flex-row gap-3 sm:gap-4",
                  index === currentSlide && "animate-slide-up animation-delay-300"
                )}
              >
                <a href="/ppdb" className="btn-primary text-center">
                  Daftar PPDB Sekarang
                </a>
                <a href="/profil/tentang" className="btn-outline border-background text-background hover:bg-background hover:text-foreground text-center">
                  Tentang Kami
                </a>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 w-10 h-10 lg:w-12 lg:h-12 bg-background/20 backdrop-blur-sm rounded-full flex items-center justify-center text-background hover:bg-background/30 transition-colors"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5 lg:w-6 lg:h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 w-10 h-10 lg:w-12 lg:h-12 bg-background/20 backdrop-blur-sm rounded-full flex items-center justify-center text-background hover:bg-background/30 transition-colors"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5 lg:w-6 lg:h-6" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 lg:bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={cn(
              "w-2.5 h-2.5 rounded-full transition-all duration-300",
              index === currentSlide
                ? "bg-background w-8"
                : "bg-background/50 hover:bg-background/70"
            )}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
