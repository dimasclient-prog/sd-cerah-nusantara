import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Share2 } from "lucide-react";
import { format } from "date-fns";
import { id as localeId } from "date-fns/locale";
import { toast } from "sonner";
import { useSchoolMock } from "@/context/SchoolMockContext";
import { SchoolImage } from "@/components/SchoolImage";
import { sanitizeNewsHtml } from "@/lib/sanitizeHtml";

const BeritaDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const { news } = useSchoolMock();

  const article = news.find((item) => item.slug === slug && item.is_published);
  const isAdvertorial = article?.category === "Advertorial";
  const listPath = isAdvertorial ? "/advertorial" : "/berita";
  const listLabel = isAdvertorial ? "Advertorial" : "Berita";

  const relatedArticles = article
    ? news
        .filter(
          (item) =>
            item.is_published &&
            item.id !== article.id &&
            (isAdvertorial
              ? item.category === "Advertorial"
              : item.category !== "Advertorial")
        )
        .slice(0, 3)
    : [];

  const sanitizedHtml = useMemo(
    () => (article?.content ? sanitizeNewsHtml(article.content) : ""),
    [article?.content]
  );

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("Link berita berhasil disalin");
  };

  if (!article) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center p-6">
          <div className="text-center max-w-md space-y-4">
            <h1 className="text-2xl font-bold text-foreground">Berita Tidak Ditemukan</h1>
            <p className="text-muted-foreground text-sm">
              Artikel yang Anda cari tidak tersedia atau telah diarsipkan.
            </p>
            <Link to="/berita">
              <Button>Kembali ke Daftar Berita</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-background">
        <div className="bg-muted/40 border-b border-border py-3.5">
          <div className="container-school">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground overflow-hidden">
              <Link to="/" className="hover:text-primary transition-colors whitespace-nowrap">
                Beranda
              </Link>
              <span aria-hidden="true">/</span>
              <Link to={listPath} className="hover:text-primary transition-colors whitespace-nowrap">
                {listLabel}
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-foreground truncate">{article.title}</span>
            </div>
          </div>
        </div>

        <div className="container-school py-10 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <article className="bg-card rounded-2xl border border-border overflow-hidden">
                {article.image_url && (
                  <div className="aspect-video w-full overflow-hidden bg-muted">
                    <SchoolImage
                      src={article.image_url}
                      alt={article.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="p-6 md:p-8">
                  <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-muted-foreground mb-3 tabular-nums">
                    <span className="font-semibold text-primary">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <time>
                      {format(new Date(article.published_at || article.created_at), "dd MMMM yyyy", {
                        locale: localeId,
                      })}
                    </time>
                    <span aria-hidden="true">·</span>
                    <span>{article.author || "Tim Redaksi"}</span>
                  </div>

                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-5 leading-tight">
                    {article.title}
                  </h1>

                  {article.excerpt && (
                    <p className="text-base sm:text-lg text-muted-foreground mb-6 pb-6 border-b border-border leading-relaxed">
                      {article.excerpt}
                    </p>
                  )}

                  <div
                    className="prose prose-slate max-w-none prose-headings:font-bold prose-a:text-primary prose-img:rounded-xl prose-img:my-6 prose-img:border prose-img:border-border prose-img:max-w-full prose-img:h-auto text-foreground leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
                  />

                  <div className="mt-8 pt-6 border-t border-border flex flex-wrap items-center justify-between gap-4">
                    <Link to={listPath}>
                      <Button variant="outline" className="gap-2">
                        <ArrowLeft className="w-4 h-4" />
                        Kembali ke {listLabel}
                      </Button>
                    </Link>

                    <Button variant="outline" size="sm" onClick={handleCopyLink} className="gap-2">
                      <Share2 className="w-4 h-4" />
                      Salin Link Berita
                    </Button>
                  </div>
                </div>
              </article>
            </div>

            <aside className="lg:col-span-1">
              {relatedArticles.length > 0 && (
                <div className="bg-card rounded-2xl border border-border p-6 sticky top-24">
                  <h3 className="text-lg font-bold text-foreground mb-4">
                    {isAdvertorial ? "Advertorial Lainnya" : "Berita Lainnya"}
                  </h3>
                  <div className="space-y-4">
                    {relatedArticles.map((related) => (
                      <Link
                        key={related.id}
                        to={`${isAdvertorial ? "/advertorial" : "/berita"}/${related.slug}`}
                        className="block group"
                      >
                        <div className="flex gap-3">
                          <div className="w-20 h-16 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
                            <SchoolImage
                              src={related.image_url}
                              alt={related.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs text-primary font-medium mb-0.5">
                              {related.category}
                            </p>
                            <h4 className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-1">
                              {related.title}
                            </h4>
                            <p className="text-xs text-muted-foreground tabular-nums">
                              {format(
                                new Date(related.published_at || related.created_at),
                                "dd MMM yyyy",
                                { locale: localeId }
                              )}
                            </p>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <Link to={listPath} className="block mt-5">
                    <Button variant="outline" className="w-full">
                      {isAdvertorial ? "Lihat Semua Advertorial" : "Lihat Semua Berita"}
                    </Button>
                  </Link>
                </div>
              )}
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BeritaDetail;
