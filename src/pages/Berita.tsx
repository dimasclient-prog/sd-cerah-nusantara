import { useState } from "react";
import { Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ArrowRight, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { id as localeId } from "date-fns/locale";
import { useSchoolMock } from "@/context/SchoolMockContext";
import { SchoolImage } from "@/components/SchoolImage";
import { PageGuard, PageCustomSection } from "@/components/PageGuard";
import { usePageMeta } from "@/hooks/usePageMeta";

const categories = ["Semua", "Prestasi", "Kegiatan", "Pengumuman", "Akademik", "Informasi"];

const Berita = () => {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const { news } = useSchoolMock();
  const { title, description } = usePageMeta(
    "/berita",
    "Berita & Pengumuman",
    "Informasi terbaru seputar kegiatan, prestasi, dan agenda sekolah"
  );

  const publishedNews = news.filter(
    (item) => item.is_published && item.category !== "Advertorial"
  );

  const filteredNews = publishedNews.filter((item) => {
    const matchesCategory = activeCategory === "Semua" || item.category === activeCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <PageGuard path="/berita">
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
          <div className="container-school">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex flex-wrap items-center gap-1.5 p-1 bg-muted rounded-lg">
                {categories.map((category) => (
                  <button
                    type="button"
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={cn(
                      "px-3.5 py-1.5 rounded-md text-sm font-medium transition-colors whitespace-nowrap shrink-0",
                      activeCategory === category
                        ? "bg-card text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Cari berita..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 pr-4 py-2 rounded-lg border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring w-full md:w-64"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-school">
            {filteredNews.length === 0 ? (
              <div className="text-center py-12 border border-border rounded-xl bg-card">
                <p className="text-muted-foreground">Tidak ada berita yang sesuai filter pencarian.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredNews.map((item) => (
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
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-all"
                      >
                        Baca Selengkapnya
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
        <PageCustomSection path="/berita" />
      </main>

      <Footer />
    </div>
    </PageGuard>
  );
};

export default Berita;
