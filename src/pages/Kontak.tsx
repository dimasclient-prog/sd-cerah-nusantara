import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  Instagram,
  Facebook,
  Youtube,
  MessageCircle,
  Globe,
  ExternalLink,
} from "lucide-react";
import { toast } from "sonner";
import { useSchoolMock } from "@/context/SchoolMockContext";
import { SCHOOL_IMAGES } from "@/data/mockSchoolData";
import { SchoolImage } from "@/components/SchoolImage";
import { PageGuard, PageCustomSection } from "@/components/PageGuard";
import { usePageMeta } from "@/hooks/usePageMeta";

const Kontak = () => {
  const { settings } = useSchoolMock();
  const { title, description } = usePageMeta(
    "/kontak",
    "Hubungi Kami",
    `Layanan informasi orang tua, calon siswa, dan masyarakat ${settings.schoolName}`
  );

  const socialLinks = [
    { label: "Instagram", href: settings.instagramUrl, icon: Instagram },
    { label: "Facebook", href: settings.facebookUrl, icon: Facebook },
    { label: "YouTube", href: settings.youtubeUrl, icon: Youtube },
    { label: "TikTok", href: settings.tiktokUrl, icon: Globe },
    { label: "WhatsApp", href: settings.whatsappUrl, icon: MessageCircle },
  ].filter((item) => /^https?:\/\//i.test(item.href?.trim() || ""));
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Pesan berhasil dikirim! (Simulasi Mockup)");
    setSubmitted(true);
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <PageGuard path="/kontak">
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          <section className="bg-gradient-hero py-14 lg:py-20">
            <div className="container-school">
              <div className="max-w-2xl mx-auto text-center">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                  {title}
                </h1>
                <p className="text-lg text-blue-100">{description}</p>
              </div>
            </div>
          </section>

        <section className="section-padding">
          <div className="container-school">
            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <h2 className="section-title mb-2">Kirim Pesan</h2>
                <p className="section-subtitle mb-6">
                  Isi formulir di bawah ini untuk pertanyaan seputar PPDB maupun akademik
                </p>

                {submitted && (
                  <div className="mb-6 p-4 rounded-xl bg-secondary-light border border-secondary/20 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                    <div className="text-sm">
                      <p className="font-semibold text-foreground">Pesan diterima</p>
                      <p className="text-muted-foreground">
                        Terima kasih telah menghubungi {settings.schoolName}. Tim tata usaha kami akan merespons pada jam kerja.
                      </p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1.5">
                        Nama Lengkap *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                        placeholder="Nama orang tua / pengirim"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1.5">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                        placeholder="nama@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-1.5">
                        Nomor Telepon / WhatsApp
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                        placeholder="08xxxxxxxxxx"
                      />
                    </div>
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-1.5">
                        Subjek *
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      >
                        <option value="">Pilih Subjek</option>
                        <option value="ppdb">Informasi PPDB</option>
                        <option value="akademik">Informasi Akademik</option>
                        <option value="kerjasama">Kerjasama & Kunjungan</option>
                        <option value="lainnya">Lainnya</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-1.5">
                      Pesan *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                      placeholder="Tulis pertanyaan atau pesan Anda..."
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                    <Send className="w-4 h-4" />
                    Kirim Pesan
                  </button>
                </form>
              </div>

              <div className="space-y-4">
                <h2 className="section-title mb-2">Informasi Kontak</h2>
                <p className="section-subtitle mb-6">
                  Saluran resmi komunikasi {settings.schoolName}
                </p>

                <div className="flex items-start gap-4 p-4 bg-card rounded-xl border border-border">
                  <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-sm text-foreground mb-0.5">Alamat</h4>
                    <p className="text-sm text-muted-foreground">{settings.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-card rounded-xl border border-border">
                  <Phone className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-sm text-foreground mb-0.5">Telepon</h4>
                    <p className="text-sm text-muted-foreground tabular-nums">{settings.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-card rounded-xl border border-border">
                  <Mail className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-sm text-foreground mb-0.5">Email</h4>
                    <p className="text-sm text-muted-foreground">{settings.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-card rounded-xl border border-border">
                  <Clock className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-sm text-foreground mb-0.5">Jam Operasional</h4>
                    <p className="text-sm text-muted-foreground">{settings.operatingHours}</p>
                  </div>
                </div>

                {socialLinks.length > 0 && (
                  <div className="p-4 bg-card rounded-xl border border-border space-y-3">
                    <h4 className="font-semibold text-sm text-foreground">Media Sosial Resmi</h4>
                    <div className="flex flex-wrap gap-2">
                      {socialLinks.map((item) => (
                        <a
                          key={item.label}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-border bg-muted/40 text-xs font-medium text-foreground hover:border-primary hover:text-primary transition-colors"
                        >
                          <item.icon className="w-4 h-4" />
                          <span>{item.label}</span>
                          <ExternalLink className="w-3 h-3 opacity-60" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                <div className="rounded-2xl overflow-hidden border border-border aspect-[16/9] bg-muted mt-4">
                  <SchoolImage
                    src={SCHOOL_IMAGES.campus}
                    alt={`Lokasi ${settings.schoolName}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
        <PageCustomSection path="/kontak" />
      </main>

      <Footer />
    </div>
    </PageGuard>
  );
};

export default Kontak;
