import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Menu, X, Home, Info, Camera, Image as ImageIcon, MessageSquare, Phone } from "lucide-react";
import logo from "@/assets/logo.jpeg";
import { SITE } from "@/lib/site";

const nav = [
  { to: "/", label: "Home", icon: Home },
  { to: "/about", label: "About", icon: Info },
  { to: "/services", label: "Services", icon: Camera },
  { to: "/gallery", label: "Gallery", icon: ImageIcon },
  { to: "/contact", label: "Contact", icon: MessageSquare },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img src={logo} alt={SITE.name} className="h-12 w-auto rounded-sm" />
          <span className="hidden font-serif text-lg leading-tight sm:block">
            <span className="block text-foreground">Sri Kanth</span>
            <span className="block text-xs uppercase tracking-widest text-primary">Photo Studio</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((n) => {
            const active = isActive(n.to);
            return (
              <Link
                key={n.to}
                to={n.to}
                className={`group relative inline-flex items-center gap-2 text-sm font-medium uppercase tracking-wider transition-colors hover:text-foreground ${
                  active ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                <n.icon className="h-4 w-4" />
                {n.label}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all duration-300 ${
                    active ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <a
          href={`tel:${SITE.phoneIntl}`}
          className="hidden items-center gap-2 rounded-full bg-gradient-red px-5 py-2 text-sm font-semibold text-primary-foreground shadow-elegant transition hover:opacity-90 md:inline-flex"
        >
          <Phone className="h-4 w-4" /> Call Now
        </a>

        <button
          aria-label="Toggle menu"
          className="rounded-md p-2 text-foreground md:hidden"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <nav className="flex flex-col px-4 py-3">
            {nav.map((n) => {
              const active = isActive(n.to);
              return (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 rounded-md px-3 py-3 text-sm font-medium uppercase tracking-wider transition-colors ${
                    active ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <n.icon className="h-4 w-4" /> {n.label}
                </Link>
              );
            })}
            <a
              href={`tel:${SITE.phoneIntl}`}
              className="mt-2 rounded-md bg-gradient-red px-3 py-3 text-center text-sm font-semibold text-primary-foreground"
            >
              Call {SITE.phone}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
