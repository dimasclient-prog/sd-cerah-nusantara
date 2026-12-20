import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "sonner";
import {
  Plus,
  Pencil,
  Trash2,
  Search,
  Upload,
  X,
  ExternalLink,
} from "lucide-react";
import { format } from "date-fns";
import { id as localeId } from "date-fns/locale";
import { useSchoolMock } from "@/context/SchoolMockContext";
import { SCHOOL_IMAGES, type NewsArticle } from "@/data/mockSchoolData";
import { SchoolImage } from "@/components/SchoolImage";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import { validateAndCompressImage } from "@/lib/imageUpload";

const categories = ["Pengumuman", "Kegiatan", "Prestasi", "Akademik", "Informasi", "Advertorial"];

const presetImages = [
  { label: "Kegiatan Olimpiade", value: SCHOOL_IMAGES.olympiad },
  { label: "Perpustakaan & Literasi", value: SCHOOL_IMAGES.library },
  { label: "Pramuka & Kebun", value: SCHOOL_IMAGES.scouts },
  { label: "Seni & Budaya", value: SCHOOL_IMAGES.arts },
  { label: "Pembelajaran Kelas", value: SCHOOL_IMAGES.classroom },
  { label: "Halaman Kampus", value: SCHOOL_IMAGES.campus },
];

interface ManageNewsProps {
  mode?: "news" | "advertorial";
}

const ManageNews = ({ mode = "news" }: ManageNewsProps) => {
  const isAdvertorialMode = mode === "advertorial";
  const defaultCategory = isAdvertorialMode ? "Advertorial" : "Pengumuman";
  const defaultAuthor = isAdvertorialMode ? "Mitra Pendidikan" : "Tim Redaksi Sekolah";

  const { news, addNews, updateNews, deleteNews } = useSchoolMock();
  const [searchQuery, setSearchQuery] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState<NewsArticle | null>(null);
  const [isUploadingImage, setIsUploadingImage] = useState(false);

  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState(SCHOOL_IMAGES.olympiad);
  const [category, setCategory] = useState(defaultCategory);
  const [author, setAuthor] = useState(defaultAuthor);
  const [isPublished, setIsPublished] = useState(true);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setIsDialogOpen(false);
    setEditingArticle(null);
    setTitle("");
    setExcerpt("");
    setContent("");
    setImageUrl(SCHOOL_IMAGES.olympiad);
    setCategory(defaultCategory);
    setAuthor(defaultAuthor);
    setIsPublished(true);
    setSearchQuery("");
  }, [mode, defaultCategory, defaultAuthor]);

  const resetForm = () => {
    setTitle("");
    setExcerpt("");
    setContent("");
    setImageUrl(SCHOOL_IMAGES.olympiad);
    setCategory(defaultCategory);
    setAuthor(defaultAuthor);
    setIsPublished(true);
    setEditingArticle(null);
  };

  const openEditDialog = (article: NewsArticle) => {
    setEditingArticle(article);
    setTitle(article.title);
    setExcerpt(article.excerpt);
    setContent(article.content);
    setImageUrl(article.image_url);
    setCategory(article.category);
    setAuthor(article.author || "Tim Redaksi Sekolah");
    setIsPublished(article.is_published);
    setIsDialogOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploadingImage(true);
      const dataUrl = await validateAndCompressImage(file, 1200);
      setImageUrl(dataUrl);
      toast.success(`Gambar "${file.name}" berhasil diunggah`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Gagal memproses gambar");
    } finally {
      setIsUploadingImage(false);
      e.target.value = "";
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error("Judul tidak boleh kosong");
      return;
    }

    const finalContent = content.trim() || `<p>${excerpt.trim() || title.trim()}</p>`;

    if (editingArticle) {
      updateNews(editingArticle.id, {
        title: title.trim(),
        excerpt: excerpt.trim(),
        content: finalContent,
        image_url: imageUrl.trim() || SCHOOL_IMAGES.campus,
        category,
        author: author.trim() || "Tim Redaksi Sekolah",
        is_published: isPublished,
        published_at: isPublished ? new Date().toISOString() : editingArticle.published_at,
      });
      toast.success("Berita berhasil diperbarui");
    } else {
      addNews({
        title: title.trim(),
        excerpt: excerpt.trim() || title.trim(),
        content: finalContent,
        image_url: imageUrl.trim() || SCHOOL_IMAGES.campus,
        category,
        author: author.trim() || "Tim Redaksi Sekolah",
        is_published: isPublished,
        published_at: new Date().toISOString(),
      });
      toast.success("Berita berhasil ditambahkan");
    }

    setIsDialogOpen(false);
    resetForm();
  };

  const handleDelete = (id: string) => {
    deleteNews(id);
    toast.success("Berita berhasil dihapus");
  };

  const scopedArticles = isAdvertorialMode
    ? news.filter((article) => article.category === "Advertorial")
    : news.filter((article) => article.category !== "Advertorial");

  const filteredArticles = scopedArticles.filter(
    (article) =>
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const isCustomUploadedImage = imageUrl.startsWith("data:");
  const isPresetImage = presetImages.some((p) => p.value === imageUrl);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              {isAdvertorialMode ? "Kelola Advertorial" : "Kelola Berita"}
            </h1>
            <p className="text-muted-foreground mt-1">
              {isAdvertorialMode
                ? "Berita khusus kemitraan & advertorial yang tautannya hanya ditampilkan di footer website"
                : "Tambah, edit, dan publikasikan berita sekolah dengan dukungan HTML & unggah sampul"}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {isAdvertorialMode && (
              <Link to="/advertorial" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="gap-2">
                  <ExternalLink className="h-4 w-4" />
                  Lihat Halaman Advertorial
                </Button>
              </Link>
            )}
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
                  {isAdvertorialMode ? "Tambah Advertorial" : "Tambah Berita"}
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-5xl w-[95vw] max-h-[92vh] overflow-y-auto p-6">
                <DialogHeader className="pb-2 border-b border-border">
                  <DialogTitle className="text-xl">
                    {editingArticle
                      ? isAdvertorialMode
                        ? "Edit Advertorial"
                        : "Edit Berita"
                      : isAdvertorialMode
                      ? "Tambah Advertorial Baru"
                      : "Tambah Berita Baru"}
                  </DialogTitle>
                </DialogHeader>

              <form onSubmit={handleSubmit} className="space-y-6 pt-2">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Left / Main Column: Title, Excerpt, HTML Editor */}
                  <div className="lg:col-span-2 space-y-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="title">Judul Berita *</Label>
                      <Input
                        id="title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Contoh: Siswa SD Cerah Nusantara Juara Olimpiade Sains"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="excerpt">Ringkasan Singkat</Label>
                      <Textarea
                        id="excerpt"
                        value={excerpt}
                        onChange={(e) => setExcerpt(e.target.value)}
                        placeholder="Ringkasan 1-2 kalimat yang tampil di kartu beranda"
                        rows={2}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Konten Berita</Label>
                      <RichTextEditor
                        key={editingArticle?.id ?? "new"}
                        value={content}
                        onChange={setContent}
                        placeholder="Ketik isi berita seperti di Word, atau beralih ke Mode HTML untuk mengedit kode HTML langsung..."
                      />
                      <p className="text-xs text-muted-foreground">
                        Gunakan Mode Visual (Word) secara default, klik <strong>Sisipkan Gambar</strong> (atau tempel/seret gambar) untuk menyisipkan foto di tengah teks, atau klik Mode HTML untuk menyunting tag HTML mentah.
                      </p>
                    </div>
                  </div>

                  {/* Right Sidebar Column: Cover Image Upload & Metadata */}
                  <div className="space-y-4">
                    <div className="space-y-2 p-4 rounded-xl border border-border bg-muted/30">
                      <Label>Gambar Sampul</Label>
                      <div className="relative aspect-[16/10] rounded-lg overflow-hidden border border-border bg-muted">
                        <SchoolImage
                          src={imageUrl}
                          alt="Pratinjau sampul berita"
                          className="w-full h-full object-cover"
                        />
                        {isCustomUploadedImage && (
                          <button
                            type="button"
                            onClick={() => setImageUrl(SCHOOL_IMAGES.olympiad)}
                            className="absolute top-2 right-2 w-7 h-7 rounded-full bg-slate-950/70 text-white flex items-center justify-center hover:bg-slate-950"
                            title="Kembalikan gambar bawaan"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        )}
                      </div>

                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />

                      <Button
                        type="button"
                        variant="outline"
                        className="w-full gap-2"
                        disabled={isUploadingImage}
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <Upload className="w-4 h-4" />
                        {isUploadingImage ? "Memproses Gambar..." : "Upload Gambar dari Perangkat"}
                      </Button>

                      <div className="space-y-1.5 pt-1">
                        <Label htmlFor="presetImage" className="text-xs text-muted-foreground">
                          Atau pilih foto galeri sekolah
                        </Label>
                        <Select
                          value={isPresetImage ? imageUrl : ""}
                          onValueChange={setImageUrl}
                        >
                          <SelectTrigger id="presetImage">
                            <SelectValue placeholder="Pilih foto bawaan..." />
                          </SelectTrigger>
                          <SelectContent>
                            {presetImages.map((img) => (
                              <SelectItem key={img.value} value={img.value}>
                                {img.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="imageUrlInput" className="text-xs text-muted-foreground">
                          Atau tempel URL gambar
                        </Label>
                        <Input
                          id="imageUrlInput"
                          value={isCustomUploadedImage ? "" : imageUrl}
                          onChange={(e) => setImageUrl(e.target.value)}
                          placeholder="https://..."
                          className="text-xs"
                        />
                      </div>
                    </div>

                    <div className="space-y-3 p-4 rounded-xl border border-border bg-card">
                      <div className="space-y-1.5">
                        <Label htmlFor="category">Kategori</Label>
                        <Select value={category} onValueChange={setCategory}>
                          <SelectTrigger id="category">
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

                      <div className="space-y-1.5">
                        <Label htmlFor="author">Penulis</Label>
                        <Input
                          id="author"
                          value={author}
                          onChange={(e) => setAuthor(e.target.value)}
                          placeholder="Tim Redaksi Sekolah"
                        />
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-border">
                        <Label htmlFor="published" className="cursor-pointer">
                          Terbitkan sekarang
                        </Label>
                        <Switch
                          id="published"
                          checked={isPublished}
                          onCheckedChange={setIsPublished}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-4 border-t border-border">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Batal
                  </Button>
                  <Button type="submit">
                    {editingArticle
                      ? "Perbarui"
                      : isAdvertorialMode
                      ? "Simpan Advertorial"
                      : "Simpan Berita"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
          </div>
        </div>

        <Card className="border-border">
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <CardTitle>
                {isAdvertorialMode ? "Daftar Advertorial" : "Daftar Berita"} ({filteredArticles.length})
              </CardTitle>
              <div className="flex items-center gap-2">
                <Search className="h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Cari berita..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="max-w-xs"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Judul</TableHead>
                  <TableHead>Kategori</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Tanggal</TableHead>
                  <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredArticles.map((article) => (
                  <TableRow key={article.id}>
                    <TableCell className="font-medium max-w-xs truncate">
                      {article.title}
                    </TableCell>
                    <TableCell>{article.category}</TableCell>
                    <TableCell>
                      <span
                        className={`text-xs font-medium ${
                          article.is_published ? "text-secondary" : "text-muted-foreground"
                        }`}
                      >
                        {article.is_published ? "Terbit" : "Draft"}
                      </span>
                    </TableCell>
                    <TableCell className="tabular-nums text-sm text-muted-foreground">
                      {format(new Date(article.created_at), "dd MMM yyyy", {
                        locale: localeId,
                      })}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => openEditDialog(article)}
                          aria-label="Edit berita"
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(article.id)}
                          className="text-destructive hover:text-destructive"
                          aria-label="Hapus berita"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default ManageNews;
