import { Link } from "react-router-dom";
import { CalendarDays, ArrowRight, Tag } from "lucide-react";

interface NewsItem {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  category: string;
  slug: string;
}

const newsItems: NewsItem[] = [
  {
    id: 1,
    title: "Siswa SD Negeri 1 Raih Juara Olimpiade Matematika Tingkat Kota",
    excerpt: "Prestasi membanggakan diraih oleh siswa kami dalam kompetisi tingkat kota yang diikuti oleh puluhan sekolah.",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&h=500&fit=crop",
    date: "28 November 2024",
    category: "Prestasi",
    slug: "juara-olimpiade-matematika",
  },
  {
    id: 2,
    title: "Peringatan Hari Guru Nasional 2024",
    excerpt: "Serangkaian kegiatan untuk memperingati jasa para guru dalam mencerdaskan kehidupan bangsa.",
    image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800&h=500&fit=crop",
    date: "25 November 2024",
    category: "Kegiatan",
    slug: "hari-guru-nasional-2024",
  },
  {
    id: 3,
    title: "Pengumuman Jadwal Ujian Akhir Semester",
    excerpt: "Informasi penting mengenai jadwal pelaksanaan Ujian Akhir Semester Ganjil Tahun Ajaran 2024/2025.",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=500&fit=crop",
    date: "20 November 2024",
    category: "Pengumuman",
    slug: "jadwal-uas-ganjil",
  },
];

const categoryColors: Record<string, string> = {
  Prestasi: "bg-school-yellow text-foreground",
  Kegiatan: "bg-school-green text-primary-foreground",
  Pengumuman: "bg-primary text-primary-foreground",
};

export function NewsSection() {
  return (
    <section className="section-padding">
      <div className="container-school">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 lg:mb-12">
          <div>
            <h2 className="section-title">Berita & Pengumuman</h2>
            <p className="section-subtitle">
              Informasi terbaru seputar kegiatan sekolah
            </p>
          </div>
          <Link
            to="/berita"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
          >
            Lihat Semua Berita
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {newsItems.map((item, index) => (
            <article
              key={item.id}
              className="card-school group animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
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
                  <time>{item.date}</time>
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
      </div>
    </section>
  );
}
