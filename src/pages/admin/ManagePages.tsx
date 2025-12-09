import AdminLayout from '@/components/admin/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, ExternalLink } from 'lucide-react';

const pages = [
  { name: 'Beranda', path: '/', description: 'Halaman utama website' },
  { name: 'Tentang Sekolah', path: '/profil/tentang', description: 'Informasi profil sekolah' },
  { name: 'Visi & Misi', path: '/profil/visi-misi', description: 'Visi dan misi sekolah' },
  { name: 'Struktur Organisasi', path: '/profil/struktur', description: 'Struktur organisasi sekolah' },
  { name: 'Kurikulum', path: '/akademik/kurikulum', description: 'Informasi kurikulum' },
  { name: 'PPDB', path: '/ppdb', description: 'Penerimaan Peserta Didik Baru' },
  { name: 'Berita', path: '/berita', description: 'Daftar berita dan pengumuman' },
  { name: 'Galeri', path: '/galeri', description: 'Galeri foto sekolah' },
  { name: 'Kontak', path: '/kontak', description: 'Informasi kontak sekolah' },
];

const ManagePages = () => {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Kelola Halaman</h1>
          <p className="text-muted-foreground mt-1">
            Lihat dan kelola halaman website
          </p>
        </div>

        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Daftar Halaman
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {pages.map((page) => (
                <div
                  key={page.path}
                  className="flex items-center justify-between p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
                >
                  <div>
                    <h3 className="font-medium text-foreground">{page.name}</h3>
                    <p className="text-sm text-muted-foreground">{page.description}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={page.path}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-foreground"
                    >
                      <Button variant="ghost" size="icon">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </a>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground mt-6 text-center">
              Untuk mengedit konten halaman, hubungi administrator sistem.
            </p>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default ManagePages;
