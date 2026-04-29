import { Link } from "react-router-dom";
import { Instagram, Youtube, Facebook, Phone, Mail, MapPin, Heart, Home, Info, Camera, Image as ImageIcon, MessageSquare } from "lucide-react";
import logo from "@/assets/logo.jpeg";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card text-card-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4 md:px-6">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <img src={logo} alt={SITE.name} className="h-14 w-auto rounded-sm" />
            <span className="font-serif text-lg leading-tight">
              <span className="block text-foreground">Sri Kanth</span>
              <span className="block text-xs uppercase tracking-widest text-primary">Photo Studio</span>
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            A complete digital photography studio in Repalle, capturing your most precious moments since 2021.
          </p>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary"><Home className="h-5 w-5" /> Home</Link></li>
            <li><Link to="/about" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary"><Info className="h-5 w-5" /> About</Link></li>
            <li><Link to="/services" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary"><Camera className="h-5 w-5" /> Services</Link></li>
            <li><Link to="/gallery" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary"><ImageIcon className="h-5 w-5" /> Gallery</Link></li>
            <li><Link to="/contact" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary"><MessageSquare className="h-5 w-5" /> Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">Contact</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-3">
              <Phone className="mt-1 h-6 w-6 shrink-0 text-primary" />
              <a href={`tel:${SITE.phoneIntl}`} className="hover:text-foreground">{SITE.phone}</a>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-1.5 h-6 w-6 shrink-0 text-primary" />
              <a href={`mailto:${SITE.email}`} className="hover:text-foreground break-all">{SITE.email}</a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-1.5 h-6 w-6 shrink-0 text-primary" />
              <span>{SITE.address.line1}, {SITE.address.line2}, {SITE.address.city} – {SITE.address.pin}</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">Follow Us</h4>
          <div className="flex gap-3">
            <a href={SITE.socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="rounded-full border border-border p-2 text-muted-foreground transition hover:border-primary hover:text-primary"><Instagram className="h-5 w-5" /></a>
            <a href={SITE.socials.youtube} target="_blank" rel="noreferrer" aria-label="YouTube" className="rounded-full border border-border p-2 text-muted-foreground transition hover:border-primary hover:text-primary"><Youtube className="h-5 w-5" /></a>
            <a href={SITE.socials.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="rounded-full border border-border p-2 text-muted-foreground transition hover:border-primary hover:text-primary"><Facebook className="h-5 w-5" /></a>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-2 px-4 py-5 text-center text-xs text-muted-foreground md:px-6">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <div className="flex items-center justify-center gap-1">
            Made with <Heart className="inline h-4 w-4 mx-1 fill-red-500 text-red-500" /> by
            <a
              href="https://staffarc.in"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-orange-500 hover:underline"
            >
              <img
                src="https://www.staffarc.in/images/Staffarc-logo.png"
                alt="StaffArc logo"
                className="h-5 w-5 object-contain"
              />
              StaffArc
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
