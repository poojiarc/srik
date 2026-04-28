import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Camera, Award, Sparkles, IndianRupee, Phone, Mail, MapPin } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { services } from "@/data/services";
import { SITE, waLink } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sri Kanth Photo Studio | Wedding & Event Photography Repalle" },
      { name: "description", content: "Traditional & cinematic wedding, baby, birthday and event photography in Repalle. Book Sri Kanth Photo Studio today." },
      { property: "og:title", content: "Sri Kanth Photo Studio | Photography in Repalle" },
      { property: "og:description", content: "Capturing Moments, Creating Memories. Wedding, baby, birthday and event photography." },
      { property: "og:image", content: "https://images.unsplash.com/photo-1519741497674-611481863552?w=1600&q=80" },
    ],
  }),
  component: HomePage,
});

const heroImages = [
  "https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=80",
  "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=1920&q=80",
  "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1920&q=80",
];

function HomePage() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % heroImages.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      {/* HERO */}
      <section className="relative h-[88vh] min-h-[560px] w-full overflow-hidden">
        <AnimatePresence mode="sync">
          <motion.img
            key={idx}
            src={heroImages[idx]}
            alt="Photography hero"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: "easeOut" }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/40 to-background" />

        <div className="relative z-10 mx-auto flex h-full max-w-5xl flex-col items-center justify-center px-4 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-4 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.3em] text-primary"
          >
            A Complete Digital Photography
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="font-serif text-5xl leading-tight md:text-7xl"
          >
            Capturing Moments,<br />
            <span className="text-gradient-red">Creating Memories</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="mt-5 max-w-2xl text-base text-muted-foreground md:text-lg"
          >
            Traditional & Cinematic Photography for Every Special Occasion
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href={waLink("Hi! I'd like to book a photography session.")}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-gradient-red px-8 py-3 text-sm font-semibold uppercase tracking-wider text-primary-foreground shadow-elegant transition hover:opacity-90"
            >
              Book Now
            </a>
            <Link
              to="/services"
              className="rounded-full border border-foreground/30 px-8 py-3 text-sm font-semibold uppercase tracking-wider text-foreground transition hover:border-primary hover:text-primary"
            >
              View Services
            </Link>
          </motion.div>

          <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
            {heroImages.map((_, i) => (
              <button
                key={i}
                aria-label={`Slide ${i + 1}`}
                onClick={() => setIdx(i)}
                className={`h-1.5 rounded-full transition-all ${i === idx ? "w-8 bg-primary" : "w-2 bg-foreground/40"}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 py-20 md:px-6 md:py-28">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <Reveal>
            <div className="img-zoom relative overflow-hidden rounded-2xl shadow-elegant">
              <img
                src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=1200&q=80"
                alt="Photographer with DSLR camera"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">About Us</span>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl">
              Built on <span className="text-gradient-red">20+ years</span> of passion
            </h2>
            <p className="mt-5 text-muted-foreground">
              Sri Kanth Photo Studio, established on 9th November 2021, is built on over 20 years of personal photography experience. We specialize in capturing life's most precious moments with creativity, precision, and passion.
            </p>
            <Link
              to="/about"
              className="mt-7 inline-flex items-center gap-2 rounded-full border border-primary/40 px-6 py-2.5 text-sm font-semibold uppercase tracking-wider text-primary transition hover:bg-primary hover:text-primary-foreground"
            >
              Read More <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-4 md:px-6">
          {[
            { icon: Award, label: "20+ Years Experience" },
            { icon: Camera, label: "Cinematic Quality" },
            { icon: IndianRupee, label: "Affordable Packages" },
            { icon: Sparkles, label: "Professional Equipment" },
          ].map((it, i) => (
            <Reveal key={it.label} delay={i * 0.08}>
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <it.icon className="h-6 w-6" />
                </div>
                <p className="font-semibold">{it.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 py-20 md:px-6 md:py-28">
        <Reveal className="text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">Our Services</span>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl">What We Capture</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            From sacred wedding rituals to your baby's first smile — every occasion deserves to be remembered beautifully.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.06}>
              <Link
                to="/services/$slug"
                params={{ slug: s.slug }}
                className="hover-lift group block overflow-hidden rounded-2xl border border-border bg-card"
              >
                <div className="img-zoom aspect-[4/3] overflow-hidden">
                  <img src={s.hero} alt={s.title} className="h-full w-full object-cover" loading="lazy" />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl text-foreground">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.short}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold uppercase tracking-wider text-primary">
                    View Details <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-red px-8 py-3 text-sm font-semibold uppercase tracking-wider text-primary-foreground shadow-elegant"
          >
            View All Services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* CONTACT PREVIEW */}
      <section className="border-t border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-6 md:py-24">
          <Reveal className="text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">Get In Touch</span>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl">Let's Create Together</h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { icon: Phone, title: "Call Us", value: SITE.phone, href: `tel:${SITE.phoneIntl}` },
              { icon: Mail, title: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
              { icon: MapPin, title: "Visit Us", value: `${SITE.address.city} – ${SITE.address.pin}`, href: "/contact" },
            ].map((c, i) => (
              <Reveal key={c.title} delay={i * 0.08}>
                <a
                  href={c.href}
                  className="hover-lift block rounded-2xl border border-border bg-background p-7 text-center"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/15 text-primary">
                    <c.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-serif text-lg">{c.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground break-all">{c.value}</p>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
