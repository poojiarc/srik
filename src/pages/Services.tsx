import { Link } from "react-router-dom";
import { ArrowRight, Camera } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { services } from "@/data/services";

export default function Services() {
  return (
    <div className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal className="text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">Our Expertise</span>
          <h1 className="mt-3 font-serif text-5xl md:text-6xl">Professional Services</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            We offer a wide range of photography and videography services, each tailored to capture the unique essence of your special occasion.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.1}>
              <Link
                to={`/services/${s.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:shadow-elegant hover:-translate-y-1"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={s.hero}
                    alt={s.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>
                <div className="flex flex-1 flex-col p-8">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Camera className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif text-2xl text-foreground">{s.title}</h3>
                  <p className="mt-3 text-muted-foreground">{s.short}</p>
                  <div className="mt-auto pt-6">
                    <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-primary">
                      View Details <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
