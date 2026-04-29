import { Phone } from "lucide-react";
import { SITE, waLink } from "@/lib/site";
import { motion } from "framer-motion";

export function FloatingActions() {
  return (
    <>
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-4">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="group relative flex items-center gap-3"
        >
          <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-lg bg-black/80 px-3 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
            Chat with us
          </span>
          <a
            href={waLink("Hi! I'd like to know more about your photography services.")}
            target="_blank"
            rel="noreferrer"
            aria-label="Chat on WhatsApp"
            className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_4px_20px_rgba(37,211,102,0.4)] transition-transform hover:scale-110 active:scale-95"
          >
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute inset-0 rounded-full bg-[#25D366]/40"
            />
            <svg viewBox="0 0 32 32" className="relative h-7 w-7 fill-current">
              <path d="M16.003 3C9.374 3 4 8.373 4 15c0 2.39.706 4.616 1.92 6.488L4 29l7.692-1.881A11.94 11.94 0 0 0 16.003 27C22.633 27 28 21.627 28 15S22.633 3 16.003 3zm0 21.6a9.6 9.6 0 0 1-4.89-1.34l-.35-.21-4.566 1.117 1.137-4.45-.228-.36A9.59 9.59 0 0 1 6.4 15c0-5.292 4.31-9.6 9.603-9.6 5.292 0 9.6 4.308 9.6 9.6 0 5.293-4.308 9.6-9.6 9.6zm5.46-7.18c-.3-.15-1.77-.873-2.045-.973-.275-.1-.476-.15-.677.15s-.776.973-.952 1.173c-.175.2-.35.225-.65.075-.3-.15-1.266-.467-2.412-1.49-.892-.795-1.494-1.776-1.67-2.076-.176-.3-.019-.462.131-.612.135-.135.3-.35.45-.525.15-.176.2-.3.3-.5.1-.2.05-.375-.025-.525-.075-.15-.677-1.63-.927-2.23-.244-.585-.493-.506-.677-.515l-.577-.01a1.108 1.108 0 0 0-.802.375c-.275.3-1.05 1.026-1.05 2.5s1.075 2.9 1.225 3.1c.15.2 2.115 3.23 5.124 4.527.717.31 1.276.494 1.713.633.72.229 1.376.197 1.894.12.578-.086 1.77-.722 2.02-1.42.25-.7.25-1.3.175-1.42-.075-.125-.275-.2-.575-.35z" />
            </svg>
          </a>
        </motion.div>
      </div>

      <a
        href={`tel:${SITE.phoneIntl}`}
        aria-label="Call now"
        className="fixed bottom-5 left-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-red text-primary-foreground shadow-elegant transition hover:scale-110 md:hidden"
      >
        <Phone className="h-6 w-6" />
      </a>
    </>
  );
}
