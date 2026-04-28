import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { Phone, Mail, MapPin, Instagram, Youtube, Facebook, Send } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { SITE, waLink } from "@/lib/site";
import { services } from "@/data/services";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Sri Kanth Photo Studio Repalle" },
      { name: "description", content: "Contact Sri Kanth Photo Studio in Repalle. Call 8978104144 or send a WhatsApp enquiry today." },
      { property: "og:title", content: "Contact Sri Kanth Photo Studio" },
      { property: "og:description", content: "Get in touch for bookings, enquiries and quotes." },
    ],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Name is required").max(80),
  email: z.string().trim().email("Invalid email").max(120),
  phone: z.string().trim().min(7, "Phone is required").max(20),
  service: z.string().min(1, "Please choose a service"),
  message: z.string().trim().min(5, "Message is too short").max(800),
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      const errs: Record<string, string> = {};
      result.error.issues.forEach((i) => { errs[i.path[0] as string] = i.message; });
      setErrors(errs);
      return;
    }
    setErrors({});
    const text = `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nService: ${form.service}\nMessage: ${form.message}`;
    window.open(waLink(text), "_blank");
  };

  return (
    <>
      <section className="relative h-[36vh] min-h-[260px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1503602642458-232111445657?w=1920&q=80"
          alt="Contact"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/60 to-background" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Get in touch</span>
          <h1 className="mt-3 font-serif text-5xl md:text-6xl">Contact Us</h1>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-2 md:px-6 md:py-20">
        <Reveal className="space-y-8">
          <div>
            <h2 className="font-serif text-3xl">Studio Information</h2>
            <p className="mt-2 text-muted-foreground">Reach out via call, WhatsApp, email or visit our studio in Repalle.</p>
          </div>

          <div className="space-y-5">
            <a href={`tel:${SITE.phoneIntl}`} className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 transition hover:border-primary">
              <Phone className="mt-1 h-5 w-5 text-primary" />
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Phone</p>
                <p className="font-semibold">{SITE.phone}</p>
              </div>
            </a>
            <a href={`mailto:${SITE.email}`} className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 transition hover:border-primary">
              <Mail className="mt-1 h-5 w-5 text-primary" />
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Email</p>
                <p className="font-semibold break-all">{SITE.email}</p>
              </div>
            </a>
            <div className="flex items-start gap-4 rounded-xl border border-border bg-card p-5">
              <MapPin className="mt-1 h-5 w-5 text-primary" />
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Address</p>
                <p className="font-semibold">{SITE.name}</p>
                <p className="text-sm text-muted-foreground">{SITE.address.line1}</p>
                <p className="text-sm text-muted-foreground">{SITE.address.line2}</p>
                <p className="text-sm text-muted-foreground">{SITE.address.city} – {SITE.address.pin}</p>
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">Follow us</p>
            <div className="mt-3 flex gap-3">
              <a href={SITE.socials.instagram1} target="_blank" rel="noreferrer" aria-label="Instagram" className="rounded-full border border-border p-3 hover:border-primary hover:text-primary"><Instagram className="h-5 w-5" /></a>
              <a href={SITE.socials.instagram2} target="_blank" rel="noreferrer" aria-label="Instagram" className="rounded-full border border-border p-3 hover:border-primary hover:text-primary"><Instagram className="h-5 w-5" /></a>
              <a href={SITE.socials.youtube} target="_blank" rel="noreferrer" aria-label="YouTube" className="rounded-full border border-border p-3 hover:border-primary hover:text-primary"><Youtube className="h-5 w-5" /></a>
              <a href={SITE.socials.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="rounded-full border border-border p-3 hover:border-primary hover:text-primary"><Facebook className="h-5 w-5" /></a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <form onSubmit={submit} className="rounded-2xl border border-border bg-card p-6 shadow-card md:p-8">
            <h2 className="font-serif text-2xl">Send a Message</h2>
            <p className="mt-1 text-sm text-muted-foreground">We'll redirect you to WhatsApp to confirm your enquiry.</p>

            <div className="mt-6 space-y-4">
              <Field label="Name" error={errors.name}>
                <input value={form.name} onChange={set("name")} className="input" placeholder="Your name" />
              </Field>
              <Field label="Email" error={errors.email}>
                <input type="email" value={form.email} onChange={set("email")} className="input" placeholder="you@example.com" />
              </Field>
              <Field label="WhatsApp Number" error={errors.phone}>
                <input value={form.phone} onChange={set("phone")} className="input" placeholder="+91 ..." />
              </Field>
              <Field label="Service" error={errors.service}>
                <select value={form.service} onChange={set("service")} className="input">
                  <option value="">Select a service</option>
                  {services.map((s) => (
                    <option key={s.slug} value={s.title}>{s.title}</option>
                  ))}
                </select>
              </Field>
              <Field label="Message" error={errors.message}>
                <textarea value={form.message} onChange={set("message")} rows={4} className="input" placeholder="Tell us about your event..." />
              </Field>
            </div>

            <button type="submit" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-red px-6 py-3 text-sm font-semibold uppercase tracking-wider text-primary-foreground shadow-elegant transition hover:opacity-90">
              Send via WhatsApp <Send className="h-4 w-4" />
            </button>
          </form>
        </Reveal>
      </section>

      <style>{`
        .input {
          width: 100%;
          background: var(--color-background);
          border: 1px solid var(--color-border);
          color: var(--color-foreground);
          border-radius: 0.625rem;
          padding: 0.7rem 0.9rem;
          font-size: 0.9rem;
          transition: border-color 0.2s;
        }
        .input:focus {
          outline: none;
          border-color: var(--color-primary);
          box-shadow: 0 0 0 3px color-mix(in oklab, var(--color-primary) 25%, transparent);
        }
      `}</style>
    </>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}
