import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Newspaper, Image, FileText, Users, ClipboardList, ArrowRight, SlidersHorizontal } from "lucide-react";
import AdminLayout from "@/components/admin/AdminLayout";
import { useSchoolMock } from "@/context/SchoolMockContext";

const Dashboard = () => {
  const { news, gallery, users, settings, ppdbSubmissions } = useSchoolMock();
  const publishedNews = news.filter((item) => item.is_published).length;

  const statCards = [
    {
      title: "Total Berita",
      value: news.length,
      description: `${publishedNews} dipublikasikan`,
      icon: Newspaper,
    },
    {
      title: "Galeri Foto",
      value: gallery.length,
      description: "Dokumentasi kegiatan sekolah",
      icon: Image,
    },
    {
      title: "Pendaftar PPDB",
      value: ppdbSubmissions.length,
      description: "Data simulasi masuk",
      icon: ClipboardList,
    },
    {
      title: "Pengguna & Staf",
      value: users.length,
      description: "Akun pengelola aktif",
      icon: Users,
    },
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard Admin</h1>
          <p className="text-muted-foreground mt-1">
            Ringkasan konten mockup untuk {settings.schoolName}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((stat) => (
            <Card key={stat.title} className="border-border">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <stat.icon className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground tabular-nums">
                  {stat.value}
                </div>
                <p className="text-xs text-muted-foreground mt-1 tabular-nums">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="border-border">
            <CardHeader>
              <CardTitle>Pendaftaran PPDB Terbaru</CardTitle>
              <CardDescription>
                Calon siswa yang mendaftar melalui formulir mockup halaman PPDB
              </CardDescription>
            </CardHeader>
            <CardContent>
              {ppdbSubmissions.length === 0 ? (
                <div className="text-center py-8 space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Belum ada pendaftar baru di sesi ini.
                  </p>
                  <Link
                    to="/ppdb"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    Coba isi formulir PPDB
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {ppdbSubmissions.slice(0, 4).map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border border-border"
                    >
                      <div>
                        <p className="font-semibold text-sm text-foreground">{item.studentName}</p>
                        <p className="text-xs text-muted-foreground">
                          Wali: {item.parentName} · <span className="font-mono tabular-nums">{item.registrationNumber}</span>
                        </p>
                      </div>
                      <span className="text-xs font-medium text-primary">{item.status}</span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader>
              <CardTitle>Pintasan Cepat</CardTitle>
              <CardDescription>Navigasi langsung ke modul pengelolaan mockup</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                <Link
                  to="/manage/hero"
                  className="flex items-center gap-2.5 p-3.5 bg-muted/50 rounded-lg border border-border hover:bg-muted transition-colors"
                >
                  <SlidersHorizontal className="h-4 w-4 text-primary shrink-0" />
                  <span className="text-sm font-medium">Hero Slider</span>
                </Link>
                <Link
                  to="/manage/berita"
                  className="flex items-center gap-2.5 p-3.5 bg-muted/50 rounded-lg border border-border hover:bg-muted transition-colors"
                >
                  <Newspaper className="h-4 w-4 text-primary shrink-0" />
                  <span className="text-sm font-medium">Kelola Berita</span>
                </Link>
                <Link
                  to="/manage/galeri"
                  className="flex items-center gap-2.5 p-3.5 bg-muted/50 rounded-lg border border-border hover:bg-muted transition-colors"
                >
                  <Image className="h-4 w-4 text-secondary shrink-0" />
                  <span className="text-sm font-medium">Kelola Galeri</span>
                </Link>
                <Link
                  to="/manage/data-sekolah"
                  className="flex items-center gap-2.5 p-3.5 bg-muted/50 rounded-lg border border-border hover:bg-muted transition-colors"
                >
                  <FileText className="h-4 w-4 text-primary shrink-0" />
                  <span className="text-sm font-medium">Data Sekolah</span>
                </Link>
                <Link
                  to="/manage/kegiatan?tab=ppdb"
                  className="flex items-center gap-2.5 p-3.5 bg-muted/50 rounded-lg border border-border hover:bg-muted transition-colors col-span-2"
                >
                  <ClipboardList className="h-4 w-4 text-secondary shrink-0" />
                  <span className="text-sm font-medium">Kegiatan &amp; PPDB</span>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Dashboard;
