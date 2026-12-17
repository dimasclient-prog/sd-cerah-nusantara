import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CalendarDays, ArrowRight, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";
import { format } from "date-fns";
import { id as localeId } from "date-fns/locale";

interface NewsItem {
  id: string;
  title: string;
  excerpt: string | null;
  image_url: string | null;
  published_at: string | null;
  created_at: string;
  category: string;
  slug: string | null;
}

const allNews: NewsItem[] = [
  {
    id: "1",
    title: "Siswa SD Terbaik Indonesia Raih Juara Olimpiade Matematika Tingkat Kota",
    excerpt: "Prestasi membanggakan diraih oleh siswa kami dalam kompetisi tingkat kota yang diikuti oleh puluhan sekolah.",
    image_url: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&h=500&fit=crop",
    published_at: "2024-11-28",
    created_at: "2024-11-28",
    category: "Prestasi",
    slug: "juara-olimpiade-matematika",
  },
  {
    id: "2",
    title: "Peringatan Hari Guru Nasional 2024",
    excerpt: "Serangkaian kegiatan untuk memperingati jasa para guru dalam mencerdaskan kehidupan bangsa.",
    image_url: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800&h=500&fit=crop",
    published_at: "2024-11-25",
    created_at: "2024-11-25",
    category: "Kegiatan",
    slug: "hari-guru-nasional-2024",
  },
  {
    id: "3",
    title: "Pengumuman Jadwal Ujian Akhir Semester",
    excerpt: "Informasi penting mengenai jadwal pelaksanaan Ujian Akhir Semester Ganjil Tahun Ajaran 2024/2025.",
    image_url: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=500&fit=crop",
    published_at: "2024-11-20",
    created_at: "2024-11-20",
    category: "Pengumuman",
    slug: "jadwal-uas-ganjil",
  },
  {
    id: "4",
    title: "Kegiatan Pramuka: Perkemahan Sabtu Minggu",
    excerpt: "Siswa kelas 4-6 mengikuti kegiatan perkemahan yang penuh dengan pembelajaran dan kebersamaan.",
    image_url: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=800&h=500&fit=crop",
    published_at: "2024-11-15",
    created_at: "2024-11-15",
    category: "Kegiatan",
    slug: "persami-pramuka",
  },
  {
    id: "5",
    title: "Program Literasi: Gerakan Gemar Membaca",
    excerpt: "Meluncurkan program baru untuk meningkatkan minat baca siswa dengan berbagai kegiatan menarik.",
    image_url: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=500&fit=crop",
    published_at: "2024-11-10",
    created_at: "2024-11-10",
    category: "Akademik",
    slug: "gerakan-gemar-membaca",
  },
  {
    id: "6",
    title: "Kunjungan ke Museum Sejarah",
    excerpt: "Siswa kelas 5 berkunjung ke Museum Sejarah dalam rangka pembelajaran di luar kelas.",
    image_url: "https://images.unsplash.com/photo-1588072432836-e10032774350?w=800&h=500&fit=crop",
    published_at: "2024-11-05",
    created_at: "2024-11-05",
    category: "Kegiatan",
    slug: "kunjungan-museum",
  },
];

const categories = ["Semua", "Prestasi", "Kegiatan", "Pengumuman", "Akademik", "Informasi"];

const categoryColors: Record<string, string> = {
  Prestasi: "bg-school-yellow text-foreground",
  Kegiatan: "bg-school-green text-primary-foreground",
  Pengumuman: "bg-primary text-primary-foreground",
  Akademik: "bg-school-orange text-primary-foreground",
  Informasi: "bg-secondary text-primary-foreground",
};

const Berita = () => {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [news, setNews] = useState<NewsItem[]>(allNews);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const { data, error } = await supabase
        .from('news_articles')
        .select('*')
        .eq('is_published', true)
        .order('published_at', { ascending: false });

      if (error) throw error;

      if (data && data.length > 0) {
        setNews(data);
      }
    } catch (error) {
      console.error('Error fetching news:', error);
      // Keep using dummy data if fetch fails
    } finally {
      setLoading(false);
    }
  };

  const filteredNews = news.filter((item) => {
    const matchesCategory = activeCategory === "Semua" || item.category === activeCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (item.excerpt?.toLowerCase().includes(searchQuery.toLowerCase()) || false);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-hero py-16 lg:py-20">
          <div className="container-school">
            <div className="max-w-2xl mx-auto text-center">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-background mb-4">
                Berita & Pengumuman
              </h1>
              <p className="text-lg text-background/90">
                Informasi terbaru seputar kegiatan dan perkembangan sekolah
              </p>
            </div>
          </div>
        </section>

        {/* Filter Section */}
        <section className="py-8 border-b border-border bg-card">
          <div className="container-school">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              {/* Categories */}
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={cn(
                      "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                      activeCategory === category
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                    )}
                  >
                    {category}
                  </button>
                ))}
              </div>

              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Cari berita..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 w-full md:w-64"
                />
              </div>
            </div>
          </div>
        </section>

        {/* News Grid */}
        <section className="section-padding">
          <div className="container-school">
            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                <p className="text-muted-foreground mt-4">Memuat berita...</p>
              </div>
            ) : filteredNews.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Tidak ada berita yang ditemukan.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {filteredNews.map((item, index) => (
                  <article
                    key={item.id}
                    className="card-school group animate-slide-up"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className="relative overflow-hidden">
                      <img
                        src={item.image_url || 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&h=500&fit=crop'}
                        alt={item.title}
                        className="w-full h-48 lg:h-52 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-4 left-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${categoryColors[item.category] || "bg-muted text-muted-foreground"}`}>
                          {item.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-5 lg:p-6">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                        <CalendarDays className="w-4 h-4" />
                        <time>
                          {format(
                            new Date(item.published_at || item.created_at),
                            'dd MMMM yyyy',
                            { locale: localeId }
                          )}
                        </time>
                      </div>
                      <h3 className="font-bold text-lg text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                        <Link to={`/berita/${item.slug}`}>
                          {item.title}
                        </Link>
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                        {item.excerpt}
                      </p>
                      <Link
                        to={`/berita/${item.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:gap-2.5 transition-all"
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
      </main>
      
      <Footer />
    </div>
  );
};

export default Berita;
