import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, MessageCircle, ArrowRight } from "lucide-react";

export function ContactCTA() {
  return (
    <section className="section-padding">
      <div className="container-school">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Map */}
          <div className="order-2 lg:order-1 animate-slide-in-left">
            <div className="rounded-2xl overflow-hidden shadow-lg border border-border">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.4!2d106.85!3d-6.2!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTInMDAuMCJTIDEwNsKwNTEnMDAuMCJF!5e0!3m2!1sen!2sid!4v1"
                width="100%"
                height="350"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi SD Negeri 1"
              />
            </div>
          </div>

          {/* Contact Info */}
          <div className="order-1 lg:order-2 animate-slide-in-right">
            <h2 className="section-title mb-2">Hubungi Kami</h2>
            <p className="section-subtitle mb-8">
              Silakan hubungi kami untuk informasi lebih lanjut tentang sekolah
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-4 p-4 bg-card rounded-xl border border-border">
                <div className="w-10 h-10 bg-primary-light rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Alamat</h4>
                  <p className="text-sm text-muted-foreground">
                    Jl. Pendidikan No. 123, Kelurahan Contoh,<br />
                    Kecamatan Contoh, Kota Contoh 12345
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-card rounded-xl border border-border">
                <div className="w-10 h-10 bg-secondary-light rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Telepon</h4>
                  <a href="tel:+62211234567" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    (021) 123-4567
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-card rounded-xl border border-border">
                <div className="w-10 h-10 bg-yellow-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-school-yellow" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Email</h4>
                  <a href="mailto:info@sdnegeri1.sch.id" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    info@sdnegeri1.sch.id
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link to="/kontak" className="btn-primary flex items-center justify-center gap-2">
                <MessageCircle className="w-4 h-4" />
                Kirim Pesan
              </Link>
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary flex items-center justify-center gap-2"
              >
                WhatsApp Sekolah
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
