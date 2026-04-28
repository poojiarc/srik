import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About | Sri Kanth Photo Studio Repalle" },
      { name: "description", content: "Founded 9 Nov 2021 with 20+ years experience. Trusted Repalle photography studio for weddings, events and family moments." },
      { property: "og:title", content: "About Sri Kanth Photo Studio" },
      { property: "og:description", content: "20+ years of photography experience. Traditional & cinematic coverage in Repalle." },
      { property: "og:image", content: "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=1600&q=80" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="relative h-[40vh] min-h-[280px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=1920&q=80"
          alt="Studio"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/60 to-background" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">About</span>
          <h1 className="mt-3 font-serif text-5xl md:text-6xl">Our Story</h1>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 md:px-6 md:py-24">
        <div className="grid gap-12 md:grid-cols-2">
          <Reveal>
            <div className="img-zoom overflow-hidden rounded-2xl shadow-elegant">
              <img
                src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=1200&q=80"
                alt="Photographer at work"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.15} className="space-y-5 text-muted-foreground">
            <h2 className="font-serif text-3xl text-foreground md:text-4xl">A trusted name in Repalle</h2>
            <p>
              Sri Kanth Photo Studio is a trusted name in Repalle for professional photography and videography services. Founded on 9th November 2021, the studio brings over 20 years of hands-on experience in capturing timeless moments.
            </p>
            <p>
              We believe every event tells a story, and our goal is to preserve those stories through high-quality visuals. From traditional ceremonies to cinematic storytelling, we blend creativity with technology to deliver stunning results.
            </p>
            <p>
              Our commitment to quality, attention to detail, and customer satisfaction makes us a preferred choice for weddings, family events, and special occasions.
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-16">
          <h3 className="font-serif text-2xl md:text-3xl">Why Choose Us</h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "20+ Years Experience",
              "Cinematic Quality",
              "Affordable Packages",
              "Professional Equipment",
            ].map((h) => (
              <div key={h} className="flex items-center gap-3 rounded-xl border border-border bg-card p-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check className="h-5 w-5" />
                </span>
                <span className="font-medium">{h}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-16 text-center">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-red px-8 py-3 text-sm font-semibold uppercase tracking-wider text-primary-foreground shadow-elegant"
          >
            Book a Session <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
