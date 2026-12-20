import { useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, Search } from "lucide-react";
import { useSchoolMock } from "@/context/SchoolMockContext";
import { SCHOOL_IMAGES, type GalleryImage } from "@/data/mockSchoolData";
import { SchoolImage } from "@/components/SchoolImage";

const categories = ["Kampus", "Kelas", "Kegiatan", "Prestasi", "Ekstrakurikuler", "Seni Budaya"];

const ManageGallery = () => {
  const { gallery, addGallery, updateGallery, deleteGallery } = useSchoolMock();
  const [searchQuery, setSearchQuery] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingImage, setEditingImage] = useState<GalleryImage | null>(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState(SCHOOL_IMAGES.campus);
  const [category, setCategory] = useState("Kegiatan");
  const [isPublished, setIsPublished] = useState(true);

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setImageUrl(SCHOOL_IMAGES.campus);
    setCategory("Kegiatan");
    setIsPublished(true);
    setEditingImage(null);
  };

  const openEditDialog = (image: GalleryImage) => {
    setEditingImage(image);
    setTitle(image.title);
    setDescription(image.description);
    setImageUrl(image.image_url);
    setCategory(image.category);
    setIsPublished(image.is_published);
    setIsDialogOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error("Judul wajib diisi");
      return;
    }

    if (editingImage) {
      updateGallery(editingImage.id, {
        title: title.trim(),
        description: description.trim(),
        image_url: imageUrl,
        category,
        is_published: isPublished,
      });
      toast.success("Foto galeri berhasil diperbarui");
    } else {
      addGallery({
        title: title.trim(),
        description: description.trim(),
        image_url: imageUrl,
        category,
        is_published: isPublished,
      });
      toast.success("Foto galeri berhasil ditambahkan");
    }

    setIsDialogOpen(false);
    resetForm();
  };

  const handleDelete = (id: string) => {
    deleteGallery(id);
    toast.success("Foto berhasil dihapus");
  };

  const filteredImages = gallery.filter(
    (image) =>
      image.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      image.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Kelola Galeri</h1>
            <p className="text-muted-foreground mt-1">
              Tambah, edit, dan atur visibilitas foto galeri mockup
            </p>
          </div>
          <Dialog
            open={isDialogOpen}
            onOpenChange={(open) => {
              setIsDialogOpen(open);
              if (!open) resetForm();
            }}
          >
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Tambah Foto
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>
                  {editingImage ? "Edit Foto Galeri" : "Tambah Foto Galeri"}
                </DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Judul Foto *</Label>
                  <Input
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Judul kegiatan"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Deskripsi</Label>
                  <Textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Keterangan singkat foto"
                    rows={2}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="imageUrl">Pilih Foto</Label>
                  <Select value={imageUrl} onValueChange={setImageUrl}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={SCHOOL_IMAGES.campus}>Halaman Kampus</SelectItem>
                      <SelectItem value={SCHOOL_IMAGES.classroom}>Kegiatan Kelas</SelectItem>
                      <SelectItem value={SCHOOL_IMAGES.olympiad}>Olimpiade Matematika</SelectItem>
                      <SelectItem value={SCHOOL_IMAGES.library}>Perpustakaan Nusantara</SelectItem>
                      <SelectItem value={SCHOOL_IMAGES.scouts}>Kebun Organik Pramuka</SelectItem>
                      <SelectItem value={SCHOOL_IMAGES.arts}>Seni Angklung & Batik</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Kategori</Label>
                  <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch
                    id="published"
                    checked={isPublished}
                    onCheckedChange={setIsPublished}
                  />
                  <Label htmlFor="published">Tampilkan di galeri publik</Label>
                </div>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Batal
                  </Button>
                  <Button type="submit">{editingImage ? "Perbarui" : "Simpan"}</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <Card className="border-border">
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <CardTitle>Daftar Foto ({filteredImages.length})</CardTitle>
              <div className="flex items-center gap-2">
                <Search className="h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Cari foto..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="max-w-xs"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredImages.map((image) => (
                <div
                  key={image.id}
                  className="border border-border rounded-xl overflow-hidden bg-card"
                >
                  <div className="aspect-[4/3] bg-muted overflow-hidden">
                    <SchoolImage
                      src={image.image_url}
                      alt={image.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                      <span className="font-semibold text-primary">{image.category}</span>
                      <span>{image.is_published ? "Tampil" : "Tersembunyi"}</span>
                    </div>
                    <h3 className="font-semibold text-foreground truncate">{image.title}</h3>
                    {image.description && (
                      <p className="text-xs text-muted-foreground line-clamp-2 mt-1">
                        {image.description}
                      </p>
                    )}
                    <div className="flex justify-end gap-1 mt-3 pt-2 border-t border-border">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => openEditDialog(image)}
                      >
                        <Pencil className="h-4 w-4 mr-1" />
                        Edit
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(image.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4 mr-1" />
                        Hapus
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default ManageGallery;
