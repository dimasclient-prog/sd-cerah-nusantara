import { useState } from "react";
import { Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ArrowRight, Search, Megaphone } from "lucide-react";
import { format } from "date-fns";
import { id as localeId } from "date-fns/locale";
import { useSchoolMock } from "@/context/SchoolMockContext";
import { SchoolImage } from "@/components/SchoolImage";
import { PageGuard, PageCustomSection } from "@/components/PageGuard";
import { usePageMeta } from "@/hooks/usePageMeta";

const Advertorial = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const { news } = useSchoolMock();
  const { title, description } = usePageMeta(
    "/advertorial",
    "Berita Advertorial",
    "Publikasi khusus program kemitraan, liputan mitra pendidikan, dan berita bersponsor"
  );

  const publishedAdvertorials = news.filter(
    (item) => item.is_published && item.category === "Advertorial"
  );

  const filteredAdvertorials = publishedAdvertorials.filter(
    (item) =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.author || "").toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <PageGuard path="/advertorial">
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          <section className="bg-gradient-hero py-14 lg:py-20">
            <div className="container-school">
              <div className="max-w-2xl mx-auto text-center">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-100 mb-3">
                  <Megaphone className="w-4 h-4" />
                  <span>Kanal Khusus Kemitraan</span>
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                  {title}
                </h1>
                <p className="text-lg text-blue-100">{description}</p>
              </div>
            </div>
          </section>

          <section className="py-6 border-b border-border bg-card">
            <div className="container-school">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <p className="text-sm text-muted-foreground">
                  Menampilkan <span className="font-semibold text-foreground">{filteredAdvertorials.length}</span> artikel advertorial terbit
                </p>

                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Cari berita advertorial..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 pr-4 py-2 rounded-lg border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring w-full sm:w-72"
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="section-padding">
            <div className="container-school">
              {filteredAdvertorials.length === 0 ? (
                <div className="text-center py-12 border border-border rounded-xl bg-card">
                  <p className="text-muted-foreground">
                    Belum ada berita advertorial yang sesuai dengan pencarian Anda.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredAdvertorials.map((item) => (
                    <article key={item.id} className="card-school group flex flex-col">
                      <Link
                        to={`/advertorial/${item.slug}`}
                        className="block aspect-[16/10] overflow-hidden bg-muted"
                      >
                        <SchoolImage
                          src={item.image_url}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </Link>
                      <div className="p-5 lg:p-6 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2.5 tabular-nums">
                            <span className="font-semibold text-amber-700">Advertorial</span>
                            <span aria-hidden="true">·</span>
                            <time>
                              {format(
                                new Date(item.published_at || item.created_at),
                                "dd MMMM yyyy",
                                { locale: localeId }
                              )}
                            </time>
                          </div>
                          <h3 className="font-bold text-lg text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                            <Link to={`/advertorial/${item.slug}`}>{item.title}</Link>
                          </h3>
                          <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                            {item.excerpt}
                          </p>
                        </div>
                        <Link
                          to={`/advertorial/${item.slug}`}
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
          <PageCustomSection path="/advertorial" />
        </main>

        <Footer />
      </div>
    </PageGuard>
  );
};

export default Advertorial;
