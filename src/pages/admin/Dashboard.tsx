import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Newspaper, Image, FileText, Users, TrendingUp, Eye } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import AdminLayout from '@/components/admin/AdminLayout';

interface Stats {
  totalArticles: number;
  publishedArticles: number;
  totalGallery: number;
  totalUsers: number;
}

const Dashboard = () => {
  const [stats, setStats] = useState<Stats>({
    totalArticles: 0,
    publishedArticles: 0,
    totalGallery: 0,
    totalUsers: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Fetch article stats
        const { count: totalArticles } = await supabase
          .from('news_articles')
          .select('*', { count: 'exact', head: true });

        const { count: publishedArticles } = await supabase
          .from('news_articles')
          .select('*', { count: 'exact', head: true })
          .eq('is_published', true);

        // Fetch gallery stats
        const { count: totalGallery } = await supabase
          .from('gallery_images')
          .select('*', { count: 'exact', head: true });

        // Fetch user stats
        const { count: totalUsers } = await supabase
          .from('profiles')
          .select('*', { count: 'exact', head: true });

        setStats({
          totalArticles: totalArticles || 0,
          publishedArticles: publishedArticles || 0,
          totalGallery: totalGallery || 0,
          totalUsers: totalUsers || 0,
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    {
      title: 'Total Berita',
      value: stats.totalArticles,
      description: `${stats.publishedArticles} dipublikasikan`,
      icon: Newspaper,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      title: 'Galeri Foto',
      value: stats.totalGallery,
      description: 'Total gambar',
      icon: Image,
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
    },
    {
      title: 'Pengguna',
      value: stats.totalUsers,
      description: 'Pengguna terdaftar',
      icon: Users,
      color: 'text-school-orange',
      bgColor: 'bg-school-orange/10',
    },
    {
      title: 'Halaman',
      value: 8,
      description: 'Halaman aktif',
      icon: FileText,
      color: 'text-school-yellow',
      bgColor: 'bg-school-yellow/10',
    },
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Selamat datang di panel admin SD Negeri Contoh
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((stat, index) => (
            <Card key={index} className="border-border/50">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">
                  {loading ? '...' : stat.value}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Aktivitas Terbaru
              </CardTitle>
              <CardDescription>Aktivitas terkini di website</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                  <span className="text-sm text-foreground">Sistem siap digunakan</span>
                </div>
                <p className="text-sm text-muted-foreground text-center py-4">
                  Belum ada aktivitas terbaru
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-primary" />
                Pintasan Cepat
              </CardTitle>
              <CardDescription>Akses cepat ke fitur utama</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href="/manage/berita"
                  className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
                >
                  <Newspaper className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">Tambah Berita</span>
                </a>
                <a
                  href="/manage/galeri"
                  className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
                >
                  <Image className="h-4 w-4 text-secondary" />
                  <span className="text-sm font-medium">Upload Galeri</span>
                </a>
                <a
                  href="/manage/halaman"
                  className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
                >
                  <FileText className="h-4 w-4 text-school-orange" />
                  <span className="text-sm font-medium">Edit Halaman</span>
                </a>
                <a
                  href="/manage/pengguna"
                  className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
                >
                  <Users className="h-4 w-4 text-school-yellow" />
                  <span className="text-sm font-medium">Kelola User</span>
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Dashboard;
