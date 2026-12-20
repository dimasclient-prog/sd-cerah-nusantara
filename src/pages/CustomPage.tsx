import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Settings2 } from "lucide-react";
import { format } from "date-fns";
import { id as localeId } from "date-fns/locale";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { useSchoolMock } from "@/context/SchoolMockContext";
import { useAuth } from "@/hooks/useAuth";
import { sanitizeNewsHtml } from "@/lib/sanitizeHtml";

const CustomPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const { pages } = useSchoolMock();
  const { isAdmin } = useAuth();

  const page = pages.find(
    (p) => p.slug === slug || p.path === `/halaman/${slug}`
  );

  const sanitizedHtml = useMemo(
    () => (page?.content ? sanitizeNewsHtml(page.content) : ""),
    [page?.content]
  );

  if (!page) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center p-6">
          <div className="text-center max-w-md space-y-4">
            <h1 className="text-2xl font-bold text-foreground">Halaman Tidak Ditemukan</h1>
            <p className="text-sm text-muted-foreground">
              Halaman yang Anda tuju tidak tersedia atau telah dihapus oleh pengelola website.
            </p>
            <Link to="/">
              <Button className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                Kembali ke Beranda
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!page.is_published) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center p-6 bg-muted/20">
          <div className="max-w-md w-full bg-card border border-border rounded-2xl p-8 text-center space-y-4">
            <div className="space-y-1.5">
              <span className="inline-block text-xs font-semibold uppercase tracking-wider text-amber-700 bg-amber-100 px-2.5 py-0.5 rounded-md">
                Status: Draft
              </span>
              <h1 className="text-2xl font-bold text-foreground">
                Halaman Belum Diterbitkan
              </h1>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Halaman <strong>{page.title}</strong> masih berstatus draft dan sedang disiapkan oleh
                admin sekolah.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              <Link to="/">
                <Button variant="outline" className="gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  Ke Beranda
                </Button>
              </Link>
              {isAdmin && (
                <Link to="/manage/halaman">
                  <Button className="gap-2">
                    <Settings2 className="w-4 h-4" />
                    Kelola Halaman
                  </Button>
                </Link>
              )}
            </div>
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
              <span className="text-foreground truncate">{page.title}</span>
            </div>
          </div>
        </div>

        <section className="bg-gradient-hero py-14 lg:py-20">
          <div className="container-school">
            <div className="max-w-2xl mx-auto text-center">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                {page.title}
              </h1>
              {page.description && (
                <p className="text-lg text-blue-100">{page.description}</p>
              )}
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-school">
            <article className="max-w-4xl mx-auto bg-card rounded-2xl border border-border p-6 md:p-10">
              {sanitizedHtml ? (
                <div
                  className="prose prose-slate max-w-none prose-headings:font-bold prose-a:text-primary prose-img:rounded-xl prose-img:my-6 prose-img:border prose-img:border-border prose-img:max-w-full prose-img:h-auto text-foreground leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
                />
              ) : (
                <p className="text-sm text-muted-foreground text-center py-6">
                  Belum ada isi konten pada halaman ini.
                </p>
              )}

              <div className="mt-8 pt-6 border-t border-border flex flex-wrap items-center justify-between gap-4">
                <Link to="/">
                  <Button variant="outline" className="gap-2">
                    <ArrowLeft className="w-4 h-4" />
                    Kembali ke Beranda
                  </Button>
                </Link>
                <span className="text-xs text-muted-foreground tabular-nums">
                  Diperbarui{" "}
                  {format(new Date(page.updated_at), "dd MMMM yyyy", { locale: localeId })}
                </span>
              </div>
            </article>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default CustomPage;
