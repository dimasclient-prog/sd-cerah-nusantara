import { useMemo, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Settings2 } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { useSchoolMock } from "@/context/SchoolMockContext";
import { useAuth } from "@/hooks/useAuth";
import { sanitizeNewsHtml } from "@/lib/sanitizeHtml";

interface PageGuardProps {
  path: string;
  children: ReactNode;
}

export function PageGuard({ path, children }: PageGuardProps) {
  const { pages } = useSchoolMock();
  const { isAdmin } = useAuth();

  const page = pages.find((p) => p.path === path);

  const sanitizedCustomHtml = useMemo(
    () => (page?.content ? sanitizeNewsHtml(page.content) : ""),
    [page?.content]
  );

  if (page && !page.is_published) {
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
                Halaman Sedang Dalam Penyusunan
              </h1>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Halaman <strong>{page.title}</strong> saat ini berstatus draft dan belum
                diterbitkan untuk pengunjung umum.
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

  if (page && page.is_published && page.useCustomContent) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 bg-background">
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
              <div className="max-w-4xl mx-auto bg-card rounded-2xl border border-border p-6 md:p-10">
                {sanitizedCustomHtml ? (
                  <div
                    className="prose prose-slate max-w-none prose-headings:font-bold prose-a:text-primary prose-img:rounded-xl prose-img:my-6 prose-img:border prose-img:border-border prose-img:max-w-full prose-img:h-auto text-foreground leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: sanitizedCustomHtml }}
                  />
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-6">
                    Konten halaman ini belum diisi. Silakan lengkapi melalui menu Kelola Halaman.
                  </p>
                )}
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    );
  }

  return <>{children}</>;
}

export function PageCustomSection({ path }: { path: string }) {
  const { pages } = useSchoolMock();
  const page = pages.find((p) => p.path === path);

  const sanitizedHtml = useMemo(
    () => (page?.content ? sanitizeNewsHtml(page.content) : ""),
    [page?.content]
  );

  if (!page || !page.is_published || page.useCustomContent || !sanitizedHtml) {
    return null;
  }

  return (
    <section className="section-padding pt-0">
      <div className="container-school">
        <div className="bg-card rounded-2xl border border-border p-6 md:p-8 max-w-5xl mx-auto">
          <div
            className="prose prose-slate max-w-none prose-headings:font-bold prose-a:text-primary prose-img:rounded-xl prose-img:my-6 prose-img:border prose-img:border-border prose-img:max-w-full prose-img:h-auto text-foreground leading-relaxed"
            dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
          />
        </div>
      </div>
    </section>
  );
}
