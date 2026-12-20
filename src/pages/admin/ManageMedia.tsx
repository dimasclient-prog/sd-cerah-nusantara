import AdminLayout from "@/components/admin/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Image, FileText } from "lucide-react";
import { useSchoolMock } from "@/context/SchoolMockContext";
import { SchoolImage } from "@/components/SchoolImage";

const ManageMedia = () => {
  const { gallery } = useSchoolMock();

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Library Media</h1>
          <p className="text-muted-foreground mt-1">
            Aset foto lokal yang digunakan pada website mockup
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="border-border">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Image className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground tabular-nums">{gallery.length}</p>
                  <p className="text-sm text-muted-foreground">Aset Foto Aktif</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-border">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-secondary/10 rounded-lg">
                  <FileText className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground tabular-nums">3</p>
                  <p className="text-sm text-muted-foreground">Dokumen Panduan PPDB</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="border-border">
          <CardHeader>
            <CardTitle>Koleksi Foto Sekolah</CardTitle>
            <CardDescription>Aset gambar tersimpan secara lokal di aplikasi mockup</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {gallery.map((item) => (
                <div key={item.id} className="space-y-1.5">
                  <div className="aspect-square rounded-lg overflow-hidden border border-border bg-muted">
                    <SchoolImage
                      src={item.image_url}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-xs font-medium text-foreground truncate">{item.title}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default ManageMedia;
