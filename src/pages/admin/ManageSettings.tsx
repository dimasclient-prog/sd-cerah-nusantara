import AdminLayout from '@/components/admin/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Settings, Globe, Mail, Phone, MapPin } from 'lucide-react';

const ManageSettings = () => {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Pengaturan</h1>
          <p className="text-muted-foreground mt-1">
            Kelola pengaturan website sekolah
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                Informasi Website
              </CardTitle>
              <CardDescription>
                Pengaturan dasar website sekolah
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="siteName">Nama Sekolah</Label>
                <Input
                  id="siteName"
                  defaultValue="SD Negeri Contoh"
                  placeholder="Nama sekolah"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tagline">Tagline</Label>
                <Input
                  id="tagline"
                  defaultValue="Mewujudkan Generasi Cerdas dan Berkarakter"
                  placeholder="Tagline sekolah"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Deskripsi</Label>
                <Textarea
                  id="description"
                  rows={3}
                  placeholder="Deskripsi singkat sekolah"
                  defaultValue="Sekolah dasar negeri yang berkomitmen untuk memberikan pendidikan berkualitas."
                />
              </div>
              <Button className="w-full" disabled>
                Simpan Perubahan
              </Button>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5" />
                Informasi Kontak
              </CardTitle>
              <CardDescription>
                Pengaturan kontak sekolah
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    className="pl-10"
                    defaultValue="info@sdncontoh.sch.id"
                    placeholder="Email sekolah"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Telepon</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="phone"
                    className="pl-10"
                    defaultValue="(021) 1234567"
                    placeholder="Nomor telepon"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Alamat</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Textarea
                    id="address"
                    className="pl-10"
                    rows={2}
                    defaultValue="Jl. Pendidikan No. 123, Kota Contoh"
                    placeholder="Alamat lengkap"
                  />
                </div>
              </div>
              <Button className="w-full" disabled>
                Simpan Perubahan
              </Button>
            </CardContent>
          </Card>
        </div>

        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Pengaturan Lanjutan
            </CardTitle>
            <CardDescription>
              Fitur pengaturan lanjutan akan segera tersedia
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground text-center py-8">
              Pengaturan lanjutan sedang dalam pengembangan
            </p>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default ManageSettings;
