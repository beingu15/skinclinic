
import { Sparkles, Phone, Mail, MapPin, Instagram, Facebook, Twitter } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-muted py-12 border-t">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-primary" />
              <span className="text-xl font-headline font-bold text-primary">
                Dr. Veena's Skin Clinic
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Dr. Veena's Skin Clinic provides expert dermatological care and aesthetic treatments to help you reveal your most radiant self.
            </p>
            <div className="flex gap-4">
              <Instagram className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
              <Facebook className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
              <Twitter className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
            </div>
          </div>

          <div>
            <h3 className="font-headline font-bold mb-4 text-primary">Quick Links</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/" className="hover:text-primary">Home</Link></li>
              <li><Link href="/services" className="hover:text-primary">Our Services</Link></li>
              <li><Link href="/doctors" className="hover:text-primary">Meet Our Doctors</Link></li>
              <li><Link href="/gallery" className="hover:text-primary">Before & After Gallery</Link></li>
              <li><Link href="/blog" className="hover:text-primary">Skin & Hair Blog</Link></li>
              <li><Link href="/booking" className="hover:text-primary">Book Online</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-headline font-bold mb-4 text-primary">Services</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Medical Dermatology</li>
              <li>Aesthetic Treatments</li>
              <li>Laser Therapy</li>
              <li>Skin Rejuvenation</li>
              <li>Hair Loss (PRP)</li>
            </ul>
          </div>

          <div>
            <h3 className="font-headline font-bold mb-4 text-primary">Contact Us</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-accent shrink-0" />
                <span>Near KSRTC Bus Stand, Angamaly, Kerala 683572</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-accent shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-accent shrink-0" />
                <span>contact@veenasclinic.co.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t text-center text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Dr. Veena's Skin Clinic. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
