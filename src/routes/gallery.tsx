import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { gallery, type GalleryItem } from "@/data/gallery";
import { Testimonials } from "@/components/site/Testimonials";

const categories = ["All", "Weddings", "Baby Shoots", "Events", "Cinematic"] as const;
type Cat = typeof categories[number];

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery | Sri Kanth Photo Studio" },
      { name: "description", content: "Explore our portfolio — weddings, baby shoots, events and cinematic shots from Sri Kanth Photo Studio." },
      { property: "og:title", content: "Gallery | Sri Kanth Photo Studio" },
      { property: "og:description", content: "Photography portfolio: weddings, babies, events, cinematic." },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const [cat, setCat] = useState<Cat>("All");
  const [active, setActive] = useState<GalleryItem | null>(null);
  const items = cat === "All" ? gallery : gallery.filter((g) => g.category === cat);

  return (
    <>
      <section className="relative h-[36vh] min-h-[260px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1920&q=80"
          alt="Gallery"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/60 to-background" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Portfolio</span>
          <h1 className="mt-3 font-serif text-5xl md:text-6xl">Gallery</h1>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full px-5 py-2 text-sm font-semibold uppercase tracking-wider transition ${
                cat === c
                  ? "bg-gradient-red text-primary-foreground shadow-elegant"
                  : "border border-border text-muted-foreground hover:border-primary hover:text-primary"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {items.map((g) => (
              <motion.button
                key={g.src}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                onClick={() => setActive(g)}
                className="img-zoom group relative aspect-square overflow-hidden rounded-xl"
              >
                <img src={g.src} alt={g.alt} className="h-full w-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-background/0 transition group-hover:bg-background/40" />
                <span className="absolute bottom-3 left-3 rounded-full bg-background/80 px-3 py-1 text-xs uppercase tracking-wider opacity-0 transition group-hover:opacity-100">
                  {g.category}
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>

        <Reveal className="mt-12 text-center text-sm text-muted-foreground">
          Click any image to view larger.
        </Reveal>
      </section>

      <Testimonials />

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-background/95 p-4"
          >
            <button
              aria-label="Close"
              className="absolute right-5 top-5 rounded-full border border-border bg-card p-2 text-foreground"
              onClick={() => setActive(null)}
            >
              <X className="h-5 w-5" />
            </button>
            <motion.img
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.92 }}
              src={active.src}
              alt={active.alt}
              className="max-h-[90vh] max-w-[95vw] rounded-xl object-contain shadow-elegant"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
