import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Calendar, User, ArrowLeft, Share2, Facebook, Twitter } from 'lucide-react';
import { format } from 'date-fns';
import { id as localeId } from 'date-fns/locale';
import { toast } from 'sonner';

interface NewsArticle {
  id: string;
  title: string;
  excerpt: string | null;
  content: string | null;
  image_url: string | null;
  category: string;
  slug: string | null;
  published_at: string | null;
  created_at: string;
}

const BeritaDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [article, setArticle] = useState<NewsArticle | null>(null);
  const [relatedArticles, setRelatedArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      fetchArticle();
    }
  }, [slug]);

  const fetchArticle = async () => {
    try {
      setLoading(true);

      // Fetch main article
      const { data: articleData, error: articleError } = await supabase
        .from('news_articles')
        .select('*')
        .eq('slug', slug)
        .eq('is_published', true)
        .single();

      if (articleError) throw articleError;

      if (!articleData) {
        navigate('/berita');
        return;
      }

      setArticle(articleData);

      // Fetch related articles (same category, exclude current)
      const { data: relatedData } = await supabase
        .from('news_articles')
        .select('*')
        .eq('category', articleData.category)
        .eq('is_published', true)
        .neq('id', articleData.id)
        .order('published_at', { ascending: false })
        .limit(3);

      setRelatedArticles(relatedData || []);
    } catch (error) {
      console.error('Error fetching article:', error);
      toast.error('Gagal memuat berita');
      navigate('/berita');
    } finally {
      setLoading(false);
    }
  };

  const handleShare = (platform: string) => {
    const url = window.location.href;
    const title = article?.title || '';

    let shareUrl = '';
    switch (platform) {
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;
        break;
      case 'copy':
        navigator.clipboard.writeText(url);
        toast.success('Link berhasil disalin!');
        return;
    }

    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=400');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!article) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 bg-background">
        {/* Breadcrumb */}
        <div className="bg-muted/30 py-4">
          <div className="container-school">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Link to="/" className="hover:text-primary transition-colors">
                Beranda
              </Link>
              <span>/</span>
              <Link to="/berita" className="hover:text-primary transition-colors">
                Berita
              </Link>
              <span>/</span>
              <span className="text-foreground">{article.title}</span>
            </div>
          </div>
        </div>

        {/* Article Content */}
        <div className="container-school py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <article className="bg-card rounded-2xl shadow-sm overflow-hidden">
                {/* Featured Image */}
                {article.image_url && (
                  <div className="aspect-video w-full overflow-hidden">
                    <img
                      src={article.image_url}
                      alt={article.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="p-6 md:p-8">
                  {/* Category Badge */}
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">
                      {article.category}
                    </span>
                  </div>

                  {/* Title */}
                  <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                    {article.title}
                  </h1>

                  {/* Meta Info */}
                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6 pb-6 border-b">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>
                        {format(
                          new Date(article.published_at || article.created_at),
                          'dd MMMM yyyy',
                          { locale: localeId }
                        )}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      <span>Admin</span>
                    </div>
                  </div>

                  {/* Excerpt */}
                  {article.excerpt && (
                    <div className="text-lg text-muted-foreground mb-6 leading-relaxed italic border-l-4 border-primary pl-4">
                      {article.excerpt}
                    </div>
                  )}

                  {/* Content */}
                  <div className="prose prose-lg max-w-none">
                    <div
                      className="text-foreground leading-relaxed whitespace-pre-wrap"
                      dangerouslySetInnerHTML={{
                        __html: article.content?.replace(/\n/g, '<br />') || '',
                      }}
                    />
                  </div>

                  {/* Share Buttons */}
                  <div className="mt-8 pt-6 border-t">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-muted-foreground">
                        Bagikan:
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleShare('facebook')}
                        className="gap-2"
                      >
                        <Facebook className="w-4 h-4" />
                        Facebook
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleShare('twitter')}
                        className="gap-2"
                      >
                        <Twitter className="w-4 h-4" />
                        Twitter
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleShare('copy')}
                        className="gap-2"
                      >
                        <Share2 className="w-4 h-4" />
                        Salin Link
                      </Button>
                    </div>
                  </div>

                  {/* Back Button */}
                  <div className="mt-8">
                    <Link to="/berita">
                      <Button variant="outline" className="gap-2">
                        <ArrowLeft className="w-4 h-4" />
                        Kembali ke Berita
                      </Button>
                    </Link>
                  </div>
                </div>
              </article>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* Related Articles */}
              {relatedArticles.length > 0 && (
                <div className="bg-card rounded-2xl shadow-sm p-6 sticky top-24">
                  <h3 className="text-xl font-bold text-foreground mb-4">
                    Berita Terkait
                  </h3>
                  <div className="space-y-4">
                    {relatedArticles.map((related) => (
                      <Link
                        key={related.id}
                        to={`/berita/${related.slug}`}
                        className="block group"
                      >
                        <div className="flex gap-3">
                          {related.image_url && (
                            <div className="w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden">
                              <img
                                src={related.image_url}
                                alt={related.title}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                              />
                            </div>
                          )}
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-1">
                              {related.title}
                            </h4>
                            <p className="text-xs text-muted-foreground">
                              {format(
                                new Date(related.published_at || related.created_at),
                                'dd MMM yyyy',
                                { locale: localeId }
                              )}
                            </p>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <Link to="/berita" className="block mt-4">
                    <Button variant="outline" className="w-full">
                      Lihat Semua Berita
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BeritaDetail;
