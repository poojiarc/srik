import { Link } from "@tanstack/react-router";
import { Instagram, Youtube, Facebook, Phone, Mail, MapPin, Heart } from "lucide-react";
import logo from "@/assets/logo.jpeg";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card text-card-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4 md:px-6">
        <div className="space-y-4">
          <img src={logo} alt={SITE.name} className="h-16 w-auto rounded-sm" />
          <p className="text-sm text-muted-foreground">
            A complete digital photography studio in Repalle, capturing your most precious moments since 2021.
          </p>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="text-muted-foreground hover:text-foreground">Home</Link></li>
            <li><Link to="/about" className="text-muted-foreground hover:text-foreground">About</Link></li>
            <li><Link to="/services" className="text-muted-foreground hover:text-foreground">Services</Link></li>
            <li><Link to="/gallery" className="text-muted-foreground hover:text-foreground">Gallery</Link></li>
            <li><Link to="/contact" className="text-muted-foreground hover:text-foreground">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">Contact</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 h-4 w-4 text-primary" />
              <a href={`tel:${SITE.phoneIntl}`} className="hover:text-foreground">{SITE.phone}</a>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 h-4 w-4 text-primary" />
              <a href={`mailto:${SITE.email}`} className="hover:text-foreground break-all">{SITE.email}</a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 text-primary" />
              <span>{SITE.address.line1}, {SITE.address.line2}, {SITE.address.city} – {SITE.address.pin}</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">Follow Us</h4>
          <div className="flex gap-3">
            <a href={SITE.socials.instagram1} target="_blank" rel="noreferrer" aria-label="Instagram" className="rounded-full border border-border p-2 text-muted-foreground transition hover:border-primary hover:text-primary"><Instagram className="h-5 w-5" /></a>
            <a href={SITE.socials.instagram2} target="_blank" rel="noreferrer" aria-label="Instagram" className="rounded-full border border-border p-2 text-muted-foreground transition hover:border-primary hover:text-primary"><Instagram className="h-5 w-5" /></a>
            <a href={SITE.socials.youtube} target="_blank" rel="noreferrer" aria-label="YouTube" className="rounded-full border border-border p-2 text-muted-foreground transition hover:border-primary hover:text-primary"><Youtube className="h-5 w-5" /></a>
            <a href={SITE.socials.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="rounded-full border border-border p-2 text-muted-foreground transition hover:border-primary hover:text-primary"><Facebook className="h-5 w-5" /></a>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-muted-foreground md:flex-row md:px-6">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="h-3.5 w-3.5 fill-primary text-primary" /> by
            <a href="https://staffarc.com" target="_blank" rel="noreferrer" className="font-semibold text-foreground hover:text-primary">StaffArc</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
