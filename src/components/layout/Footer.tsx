import { Link } from "react-router-dom";
import { 
  GraduationCap, 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Facebook,
  Instagram,
  Youtube
} from "lucide-react";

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
];

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      {/* Main Footer */}
      <div className="container-school py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* School Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-hero rounded-full flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-bold text-lg">SD Terbaik Indonesia</h3>
                <p className="text-sm text-background/70">Madura Pamekasan</p>
              </div>
            </div>
            <p className="text-sm text-background/80 leading-relaxed mb-4">
              Sekolah Dasar Negeri yang berkomitmen untuk memberikan pendidikan berkualitas 
              dan membentuk generasi penerus bangsa yang berakhlak mulia.
            </p>
            <div className="flex items-center gap-3">
              <a 
                href="#" 
                className="w-9 h-9 bg-background/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a 
                href="#" 
                className="w-9 h-9 bg-background/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="#" 
                className="w-9 h-9 bg-background/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Youtube"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-base mb-4">Tautan Cepat</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.href}
                    className="text-sm text-background/70 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Academic Links */}
          <div>
            <h4 className="font-semibold text-base mb-4">Akademik</h4>
            <ul className="space-y-2.5">
              {academicLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.href}
                    className="text-sm text-background/70 hover:text-primary transition-colors"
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
                <span className="text-sm text-background/70">
                  Jl. Pendidikan No. 123, Kelurahan Contoh,
                  Kecamatan Contoh, Madura Pamekasan 12345
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                <a 
                  href="tel:+62211234567" 
                  className="text-sm text-background/70 hover:text-primary transition-colors"
                >
                  (021) 123-4567
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                <a 
                  href="mailto:info@sdnegeri1.sch.id" 
                  className="text-sm text-background/70 hover:text-primary transition-colors"
                >
                  info@sdnegeri1.sch.id
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-sm text-background/70">
                  Senin - Sabtu: 07:00 - 14:00 WIB
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="container-school py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-2 text-sm text-background/60">
            <p>
              © {new Date().getFullYear()} SD Terbaik Indonesia Madura Pamekasan. Hak Cipta Dilindungi.
            </p>
            <p>
              Dinas Pendidikan Madura Pamekasan
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
