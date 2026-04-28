import { createFileRoute, Link, Outlet, useMatches } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { services } from "@/data/services";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services | Sri Kanth Photo Studio" },
      { name: "description", content: "Wedding, baby shoot, puberty function, birthday and housewarming photography in Repalle." },
      { property: "og:title", content: "Photography Services | Sri Kanth Photo Studio" },
      { property: "og:description", content: "Explore our complete photography & videography services." },
    ],
  }),
  component: ServicesLayout,
});

function ServicesLayout() {
  const matches = useMatches();
  const isChild = matches.some((m) => m.routeId === "/services/$slug");
  if (isChild) return <Outlet />;
  return <ServicesIndex />;
}

function ServicesIndex() {
  return (
    <>
      <section className="relative h-[36vh] min-h-[260px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=1920&q=80"
          alt="Services"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/60 to-background" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">What we offer</span>
          <h1 className="mt-3 font-serif text-5xl md:text-6xl">Our Services</h1>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
                  <h3 className="font-serif text-xl">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.short}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold uppercase tracking-wider text-primary">
                    View Details <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
