import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Check, Phone } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { getService } from "@/data/services";
import { waLink } from "@/lib/site";
import { motion } from "framer-motion";

export default function ServiceDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const service = getService(slug || "");

  if (!service) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center">
        <h2 className="text-2xl font-bold">Service not found</h2>
        <Link to="/services" className="mt-4 text-primary hover:underline">
          Back to services
        </Link>
      </div>
    );
  }

  return (
    <div className="pb-24">
      {/* HERO */}
      <section className="relative h-[50vh] min-h-[400px] w-full overflow-hidden">
        <img
          src={service.hero}
          alt={service.title}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex items-center justify-center px-4 text-center">
          <div className="max-w-3xl">
            <Reveal>
              <h1 className="font-serif text-4xl font-bold text-white md:text-6xl">
                {service.title}
              </h1>
            </Reveal>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <button
          onClick={() => navigate("/services")}
          className="mb-12 inline-flex items-center gap-2 rounded-full border border-border px-5 py-2 text-sm font-medium transition-colors hover:bg-accent"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Services
        </button>

        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Reveal>
              <h2 className="font-serif text-3xl font-semibold">About This Service</h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                {service.fullContent}
              </p>
            </Reveal>

            <Reveal delay={0.2} className="mt-12">
              <h3 className="font-serif text-2xl font-semibold">What We Offer</h3>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {service.includes.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Check className="h-3 w-3" />
                    </div>
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            {service.gallery && service.gallery.length > 0 && (
              <Reveal delay={0.3} className="mt-16">
                <h3 className="font-serif text-2xl font-semibold">Service Gallery</h3>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {service.gallery.map((img, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ scale: 1.02 }}
                      className="overflow-hidden rounded-xl border border-border"
                    >
                      <img
                        src={img}
                        alt={`${service.title} gallery ${i}`}
                        className="aspect-video w-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </motion.div>
                  ))}
                </div>
              </Reveal>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-28 rounded-3xl border border-border bg-card p-8 shadow-elegant">
              <h3 className="font-serif text-2xl font-semibold">Interested?</h3>
              <p className="mt-4 text-muted-foreground">
                Ready to capture your special moments? Book your session with Sri Kanth Photo Studio today.
              </p>
              <div className="mt-8 flex flex-col gap-4">
                <a
                  href={waLink(`Hi! I'd like to book ${service.title}.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-gradient-red px-6 py-3.5 font-semibold text-primary-foreground shadow-elegant transition hover:opacity-90"
                >
                  {service.cta || "Book Now"}
                </a>
                <a
                  href="tel:+918121650381"
                  className="flex items-center justify-center gap-2 rounded-full border border-border px-6 py-3.5 font-semibold transition hover:bg-accent"
                >
                  <Phone className="h-4 w-4" /> Call for Inquiry
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
