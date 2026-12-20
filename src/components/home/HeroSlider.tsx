import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSchoolMock } from "@/context/SchoolMockContext";
import { SchoolImage } from "@/components/SchoolImage";

function renderCtaLink(
  label: string | undefined,
  path: string | undefined,
  className: string,
  withArrow = false
) {
  const cleanLabel = label?.trim();
  if (!cleanLabel) return null;

  const target = path?.trim() || "/";
  const isExternal = /^https?:\/\//i.test(target);
  const content = (
    <>
      <span>{cleanLabel}</span>
      {withArrow && <ArrowRight className="w-4 h-4" />}
    </>
  );

  if (isExternal) {
    return (
      <a href={target} target="_blank" rel="noopener noreferrer" className={className}>
        {content}
      </a>
    );
  }

  return (
    <Link to={target} className={className}>
      {content}
    </Link>
  );
}

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { heroConfig } = useSchoolMock();

  const activeSlides = heroConfig.slides.filter((slide) => slide.isActive);
  const slidesToRender = activeSlides.length > 0 ? activeSlides : heroConfig.slides.slice(0, 1);
  const slideCount = slidesToRender.length;
  const safeCurrentSlide = slideCount > 0 ? currentSlide % slideCount : 0;

  const goToSlide = useCallback((index: number) => {
    setCurrentSlide(index);
  }, []);

  const nextSlide = useCallback(() => {
    if (slideCount <= 1) return;
    setCurrentSlide((prev) => (prev + 1) % slideCount);
  }, [slideCount]);

  const prevSlide = useCallback(() => {
    if (slideCount <= 1) return;
    setCurrentSlide((prev) => (prev - 1 + slideCount) % slideCount);
  }, [slideCount]);

  useEffect(() => {
    if (!heroConfig.autoplay || slideCount <= 1) return;
    const intervalMs = Math.max(2, heroConfig.intervalSeconds || 6) * 1000;
    const timer = setInterval(nextSlide, intervalMs);
    return () => clearInterval(timer);
  }, [heroConfig.autoplay, heroConfig.intervalSeconds, slideCount, nextSlide]);

  if (slideCount === 0) return null;

  return (
    <section className="relative h-[440px] sm:h-[520px] lg:h-[600px] overflow-hidden bg-slate-950">
      {slidesToRender.map((slide, index) => (
        <div
          key={slide.id}
          className={cn(
            "absolute inset-0 transition-opacity duration-500 ease-out",
            index === safeCurrentSlide ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
          )}
        >
          <SchoolImage
            src={slide.image}
            alt={slide.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/55 to-slate-950/20" />

          <div className="relative h-full container-school flex items-center">
            <div className="max-w-2xl">
              {slide.kicker && (
                <p className="text-xs sm:text-sm font-medium tracking-wide text-blue-200 mb-3">
                  {slide.kicker}
                </p>
              )}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[3.5rem] font-bold text-white mb-4 lg:mb-5 leading-[1.12]">
                {slide.title}
              </h1>
              {slide.subtitle && (
                <p className="text-base sm:text-lg lg:text-xl text-slate-200 mb-7 lg:mb-8 max-w-xl leading-relaxed">
                  {slide.subtitle}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                {renderCtaLink(
                  slide.primaryCtaLabel,
                  slide.primaryCtaPath,
                  "inline-flex items-center gap-2 bg-primary text-primary-foreground font-semibold px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors whitespace-nowrap shrink-0",
                  true
                )}
                {renderCtaLink(
                  slide.secondaryCtaLabel,
                  slide.secondaryCtaPath,
                  "inline-flex items-center justify-center border border-white/40 text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/15 transition-colors whitespace-nowrap shrink-0"
                )}
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      {heroConfig.showArrows && slideCount > 1 && (
        <>
          <button
            type="button"
            onClick={prevSlide}
            className="hidden sm:flex absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 bg-slate-950/40 backdrop-blur-sm border border-white/20 rounded-full items-center justify-center text-white hover:bg-slate-950/65 transition-colors"
            aria-label="Slide sebelumnya"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            className="hidden sm:flex absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 bg-slate-950/40 backdrop-blur-sm border border-white/20 rounded-full items-center justify-center text-white hover:bg-slate-950/65 transition-colors"
            aria-label="Slide berikutnya"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      {/* Slide Indicators */}
      {heroConfig.showIndicators && slideCount > 1 && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
          {slidesToRender.map((slide, index) => (
            <button
              type="button"
              key={slide.id}
              onClick={() => goToSlide(index)}
              className={cn(
                "h-2 rounded-full transition-all duration-200",
                index === safeCurrentSlide
                  ? "bg-white w-8"
                  : "bg-white/45 w-2 hover:bg-white/75"
              )}
              aria-label={`Pilih slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
