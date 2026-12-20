import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { format } from "date-fns";
import { id as localeId } from "date-fns/locale";
import { useSchoolMock } from "@/context/SchoolMockContext";
import { SchoolImage } from "@/components/SchoolImage";

export function NewsSection() {
  const { news } = useSchoolMock();
  const publishedNews = news
    .filter((item) => item.is_published && item.category !== "Advertorial")
    .slice(0, 3);

  return (
    <section className="section-padding bg-muted/40">
      <div className="container-school">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <h2 className="section-title">Berita & Pengumuman</h2>
            <p className="section-subtitle">
              Informasi terbaru seputar kegiatan dan prestasi sekolah
            </p>
          </div>
          <Link
            to="/berita"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all whitespace-nowrap shrink-0"
          >
            Lihat Semua Berita
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {publishedNews.map((item) => (
            <article key={item.id} className="card-school group flex flex-col">
              <Link to={`/berita/${item.slug}`} className="block aspect-[16/10] overflow-hidden bg-muted">
                <SchoolImage
                  src={item.image_url}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </Link>
              <div className="p-5 lg:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2.5 tabular-nums">
                    <span className="font-semibold text-primary">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <time>
                      {format(new Date(item.published_at || item.created_at), "dd MMMM yyyy", {
                        locale: localeId,
                      })}
                    </time>
                  </div>
                  <h3 className="font-bold text-lg text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                    <Link to={`/berita/${item.slug}`}>{item.title}</Link>
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                    {item.excerpt}
                  </p>
                </div>
                <Link
                  to={`/berita/${item.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-all whitespace-nowrap"
                >
                  Baca Selengkapnya
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
