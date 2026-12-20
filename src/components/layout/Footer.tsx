import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  Instagram,
  Facebook,
  Youtube,
  MessageCircle,
  Globe,
} from "lucide-react";
import { useSchoolMock } from "@/context/SchoolMockContext";
import { SchoolLogo } from "@/components/SchoolLogo";

const quickLinks = [
  { name: "Beranda", href: "/" },
  { name: "Tentang Sekolah", href: "/profil/tentang" },
  { name: "PPDB", href: "/ppdb" },
  { name: "Berita", href: "/berita" },
  { name: "Galeri", href: "/galeri" },
  { name: "Kontak", href: "/kontak" },
];

const academicLinks = [
  { name: "Kurikulum", href: "/akademik/kurikulum" },
  { name: "Kalender Akademik", href: "/akademik/kalender" },
  { name: "Jadwal Pelajaran", href: "/akademik/jadwal" },
  { name: "Guru & Staff", href: "/profil/guru-staff" },
  { name: "Portal Admin (Demo)", href: "/auth" },
];

export function Footer() {
  const { settings, pages } = useSchoolMock();
  const isAdvertorialPublished =
    pages.find((p) => p.path === "/advertorial")?.is_published ?? true;
  const visibleQuickLinks = isAdvertorialPublished
    ? [
        ...quickLinks.slice(0, 4),
        { name: "Advertorial", href: "/advertorial" },
        ...quickLinks.slice(4),
      ]
    : quickLinks;

  const socialLinks = [
    { label: "Instagram", href: settings.instagramUrl, icon: Instagram },
    { label: "Facebook", href: settings.facebookUrl, icon: Facebook },
    { label: "YouTube", href: settings.youtubeUrl, icon: Youtube },
    { label: "TikTok", href: settings.tiktokUrl, icon: Globe },
    { label: "WhatsApp", href: settings.whatsappUrl, icon: MessageCircle },
  ].filter((item) => /^https?:\/\//i.test(item.href?.trim() || ""));

  return (
    <footer className="bg-foreground text-background">
      <div className="container-school py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* School Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <SchoolLogo
                src={settings.logoUrl}
                alt={settings.schoolName}
                size="md"
                darkSurface
              />
              <div>
                <h3 className="font-bold text-lg leading-tight">{settings.schoolName}</h3>
                <p className="text-xs text-background/70 tabular-nums">
                  NPSN {settings.npsn} · Akreditasi {settings.accreditation}
                </p>
              </div>
            </div>
            <p className="text-sm text-background/75 leading-relaxed mb-4">
              {settings.description}
            </p>
            {socialLinks.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 mb-5">
                {socialLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={item.label}
                    aria-label={item.label}
                    className="w-9 h-9 rounded-lg border border-background/20 flex items-center justify-center text-background/80 hover:text-background hover:border-background/50 transition-colors"
                  >
                    <item.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            )}
            <Link
              to="/auth"
              className="inline-flex items-center gap-2 text-xs font-medium text-background/80 hover:text-background border border-background/20 rounded-lg px-3 py-2 transition-colors"
            >
              <ShieldCheck className="w-4 h-4" />
              Buka Portal Admin (Mockup)
            </Link>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-base mb-4">Tautan Cepat</h4>
            <ul className="space-y-2.5">
              {visibleQuickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-background/75 hover:text-background transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Academic Links */}
          <div>
            <h4 className="font-semibold text-base mb-4">Akademik & Layanan</h4>
            <ul className="space-y-2.5">
              {academicLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-background/75 hover:text-background transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-base mb-4">Hubungi Kami</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                <span className="text-sm text-background/75">{settings.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                <a
                  href={`tel:${settings.phone.replace(/[^0-9+]/g, "")}`}
                  className="text-sm text-background/75 hover:text-background transition-colors tabular-nums"
                >
                  {settings.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                <a
                  href={`mailto:${settings.email}`}
                  className="text-sm text-background/75 hover:text-background transition-colors"
                >
                  {settings.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-sm text-background/75">{settings.operatingHours}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="container-school py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-background/65">
            <p>
              © {new Date().getFullYear()} {settings.schoolName}. Hak Cipta Dilindungi.
            </p>
            <p>
              Dinas Pendidikan Kabupaten Pamekasan · Jawa Timur
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
