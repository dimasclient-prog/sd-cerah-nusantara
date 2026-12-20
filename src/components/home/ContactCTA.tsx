import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock, MessageCircle, ArrowRight } from "lucide-react";
import { useSchoolMock } from "@/context/SchoolMockContext";
import { SCHOOL_IMAGES } from "@/data/mockSchoolData";
import { SchoolImage } from "@/components/SchoolImage";

export function ContactCTA() {
  const { settings } = useSchoolMock();

  return (
    <section className="section-padding">
      <div className="container-school">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          {/* Campus Photo Preview */}
          <div className="order-2 lg:order-1">
            <div className="h-full min-h-[300px] rounded-2xl overflow-hidden border border-border bg-muted">
              <SchoolImage
                src={SCHOOL_IMAGES.campus}
                alt={`Kampus ${settings.schoolName}`}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Contact Info */}
          <div className="order-1 lg:order-2 flex flex-col justify-between">
            <div>
              <h2 className="section-title mb-2">Kunjungi & Hubungi Kami</h2>
              <p className="section-subtitle mb-6">
                Informasi layanan tata usaha, pendaftaran siswa baru, dan kunjungan sekolah
              </p>

              <div className="space-y-3 mb-7">
                <div className="flex items-start gap-3.5 p-4 bg-card rounded-xl border border-border">
                  <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-sm text-foreground mb-0.5">Alamat Sekolah</h4>
                    <p className="text-sm text-muted-foreground">{settings.address}</p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="flex items-start gap-3.5 p-4 bg-card rounded-xl border border-border">
                    <Phone className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-sm text-foreground mb-0.5">Telepon</h4>
                      <a
                        href={`tel:${settings.phone.replace(/[^0-9+]/g, "")}`}
                        className="text-sm text-muted-foreground hover:text-primary transition-colors tabular-nums"
                      >
                        {settings.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 p-4 bg-card rounded-xl border border-border">
                    <Mail className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-sm text-foreground mb-0.5">Email</h4>
                      <a
                        href={`mailto:${settings.email}`}
                        className="text-sm text-muted-foreground hover:text-primary transition-colors break-all"
                      >
                        {settings.email}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4 bg-card rounded-xl border border-border">
                  <Clock className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-sm text-foreground mb-0.5">Jam Layanan</h4>
                    <p className="text-sm text-muted-foreground">{settings.operatingHours}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link to="/kontak" className="btn-primary inline-flex items-center justify-center gap-2">
                <MessageCircle className="w-4 h-4" />
                Kirim Pesan
              </Link>
              <Link
                to="/ppdb"
                className="btn-outline inline-flex items-center justify-center gap-2"
              >
                Info PPDB {settings.ppdbAcademicYear}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
