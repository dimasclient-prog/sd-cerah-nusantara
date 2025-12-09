import AdminLayout from '@/components/admin/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Menu, GripVertical } from 'lucide-react';

const menuItems = [
  {
    label: 'Beranda',
    path: '/',
    children: [],
  },
  {
    label: 'Profil',
    path: '#',
    children: [
      { label: 'Tentang Sekolah', path: '/profil/tentang' },
      { label: 'Visi & Misi', path: '/profil/visi-misi' },
      { label: 'Struktur Organisasi', path: '/profil/struktur' },
      { label: 'Guru & Staff', path: '/profil/guru-staff' },
    ],
  },
  {
    label: 'Akademik',
    path: '#',
    children: [
      { label: 'Kurikulum', path: '/akademik/kurikulum' },
      { label: 'Kalender Akademik', path: '/akademik/kalender' },
      { label: 'Jadwal Pelajaran', path: '/akademik/jadwal' },
    ],
  },
  {
    label: 'PPDB',
    path: '/ppdb',
    children: [],
  },
  {
    label: 'Berita',
    path: '/berita',
    children: [],
  },
  {
    label: 'Galeri',
    path: '/galeri',
    children: [],
  },
  {
    label: 'Kontak',
    path: '/kontak',
    children: [],
  },
];

const ManageMenu = () => {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Kelola Menu</h1>
          <p className="text-muted-foreground mt-1">
            Atur struktur menu navigasi website
          </p>
        </div>

        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Menu className="h-5 w-5" />
              Struktur Menu
            </CardTitle>
            <CardDescription>
              Pengaturan menu saat ini. Fitur edit akan segera tersedia.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {menuItems.map((item, index) => (
                <div key={index}>
                  <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                    <GripVertical className="h-4 w-4 text-muted-foreground cursor-move" />
                    <span className="font-medium text-foreground">{item.label}</span>
                    <span className="text-sm text-muted-foreground ml-auto">
                      {item.path}
                    </span>
                  </div>
                  {item.children.length > 0 && (
                    <div className="ml-8 mt-1 space-y-1">
                      {item.children.map((child, childIndex) => (
                        <div
                          key={childIndex}
                          className="flex items-center gap-3 p-2 bg-muted/30 rounded-lg"
                        >
                          <GripVertical className="h-3 w-3 text-muted-foreground cursor-move" />
                          <span className="text-sm text-foreground">{child.label}</span>
                          <span className="text-xs text-muted-foreground ml-auto">
                            {child.path}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground mt-6 text-center">
              Untuk mengubah struktur menu, hubungi administrator sistem.
            </p>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default ManageMenu;
