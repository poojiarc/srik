import { createFileRoute, Link, notFound, useRouter } from "@tanstack/react-router";
import { ArrowLeft, Check } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { getService, services } from "@/data/services";
import { waLink } from "@/lib/site";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = getService(params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    const s = loaderData?.service;
    return {
      meta: s
        ? [
            { title: `${s.title} | Sri Kanth Photo Studio` },
            { name: "description", content: s.short },
            { property: "og:title", content: s.title },
            { property: "og:description", content: s.short },
            { property: "og:image", content: s.hero },
          ]
        : [{ title: "Service | Sri Kanth Photo Studio" }],
    };
  },
  errorComponent: ServiceError,
  notFoundComponent: ServiceNotFound,
  component: ServiceDetailPage,
});

function ServiceError({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <h1 className="font-serif text-3xl">Something went wrong</h1>
      <p className="mt-3 text-sm text-muted-foreground">{error.message}</p>
      <button
        onClick={() => { router.invalidate(); reset(); }}
        className="mt-6 rounded-full bg-gradient-red px-6 py-2.5 text-sm font-semibold text-primary-foreground"
      >Retry</button>
    </div>
  );
}

function ServiceNotFound() {
  const { slug } = Route.useParams();
  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <h1 className="font-serif text-4xl text-primary">Service not found</h1>
      <p className="mt-3 text-sm text-muted-foreground">"{slug}" doesn't match any of our services.</p>
      <Link to="/services" className="mt-6 inline-flex rounded-full bg-gradient-red px-6 py-2.5 text-sm font-semibold text-primary-foreground">
        Back to Services
      </Link>
    </div>
  );
}

function ServiceDetailPage() {
  const { service } = Route.useLoaderData();
  const others = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <section className="relative h-[55vh] min-h-[380px] overflow-hidden">
        <img src={service.hero} alt={service.title} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/50 to-background" />
        <div className="relative z-10 mx-auto flex h-full max-w-5xl flex-col items-start justify-end px-4 pb-12 md:px-6">
          <Link to="/services" className="mb-4 inline-flex items-center gap-2 text-sm uppercase tracking-wider text-muted-foreground hover:text-primary">
            <ArrowLeft className="h-4 w-4" /> Back to Services
          </Link>
          <h1 className="font-serif text-4xl md:text-6xl">{service.title}</h1>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 md:px-6 md:py-20">
        <Reveal>
          <p className="text-lg leading-relaxed text-muted-foreground">{service.description}</p>
        </Reveal>

        <Reveal className="mt-12">
          <h2 className="font-serif text-2xl md:text-3xl">What's Included</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {service.includes.map((it: string) => (
              <li key={it} className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <Check className="h-4 w-4" />
                </span>
                <span>{it}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-serif text-2xl md:text-3xl">Gallery</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.gallery.map((g: string, i: number) => (
              <div key={i} className="img-zoom aspect-[4/3] overflow-hidden rounded-xl">
                <img src={g} alt={`${service.title} ${i + 1}`} className="h-full w-full object-cover" loading="lazy" />
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-14 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={waLink(`Hi! I'm interested in your ${service.title} service.`)}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-gradient-red px-8 py-3 text-sm font-semibold uppercase tracking-wider text-primary-foreground shadow-elegant"
          >
            Book on WhatsApp
          </a>
          <Link to="/services" className="rounded-full border border-foreground/30 px-8 py-3 text-sm font-semibold uppercase tracking-wider hover:border-primary hover:text-primary">
            Back to Services
          </Link>
        </Reveal>
      </section>

      <section className="border-t border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-6">
          <h3 className="font-serif text-2xl md:text-3xl">Other Services</h3>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((s) => (
              <Link
                key={s.slug}
                to="/services/$slug"
                params={{ slug: s.slug }}
                className="hover-lift group block overflow-hidden rounded-2xl border border-border bg-background"
              >
                <div className="img-zoom aspect-[4/3] overflow-hidden">
                  <img src={s.hero} alt={s.title} className="h-full w-full object-cover" loading="lazy" />
                </div>
                <div className="p-5">
                  <h4 className="font-serif text-lg">{s.title}</h4>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
