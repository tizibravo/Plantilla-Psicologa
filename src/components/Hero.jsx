import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { clientConfig } from "../data/clientConfig";
import { buildWhatsAppUrl } from "../utils/whatsapp";
import { EASE_OUT, ScrollParallaxImage } from "./MotionPrimitives";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const { hero, professional } = clientConfig;

  const heroWhatsAppUrl = buildWhatsAppUrl({
    source: "hero_primary_cta",
  });

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-10 pb-20 sm:pt-16 sm:pb-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Bloque Tipográfico Superior (Lead -> Support -> Actions en una sola ola) */}
        <div className="max-w-3xl">
          {/* Badge sobrio con credenciales y modalidad */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
            className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs tracking-wider uppercase text-[var(--theme-text-muted)]"
          >
            <span>{hero.eyebrow}</span>
            <span aria-hidden="true" className="opacity-40">
              •
            </span>
            <span className="font-medium text-[var(--theme-text-primary)]">
              {professional.modalitySummary}
            </span>
          </motion.div>

          {/* Titular Editorial Humanista (Lora con palabra clave en itálica) */}
          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease: EASE_OUT }}
            className="font-serif text-[clamp(2.35rem,4.8vw,4.2rem)] leading-[1.12] font-normal tracking-[-0.02em] text-[var(--theme-text-primary)]"
          >
            {hero.headlineLead}{" "}
            <span className="italic text-[var(--theme-accent)]">
              {hero.headlineItalic}
            </span>{" "}
            {hero.headlineEnd}
          </motion.h1>

          {/* Bajada contenida en ancho óptimo de lectura (58ch–62ch) */}
          <motion.p
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: EASE_OUT }}
            className="mt-6 max-w-[60ch] text-base leading-relaxed text-[var(--theme-text-muted)] sm:text-lg"
          >
            {hero.subheadline}
          </motion.p>

          {/* CTA Principal visible sin scrollear + acción secundaria discreta */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: EASE_OUT }}
            className="mt-8 flex flex-col items-stretch gap-3.5 sm:flex-row sm:items-center sm:gap-5"
          >
            <a
              href={heroWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[var(--theme-accent)] px-7 py-3.5 text-sm font-medium text-[var(--theme-accent-text)] transition-transform duration-150 ease-out hover:opacity-95 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
            >
              <span>{hero.primaryCtaLabel}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={hero.secondaryCtaHref}
              className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-full border border-[var(--theme-text-primary)]/18 px-6 py-3 text-sm font-medium text-[var(--theme-text-primary)] transition-colors duration-200 hover:border-[var(--theme-text-primary)]/40 active:scale-[0.98]"
            >
              <span>{hero.secondaryCtaLabel}</span>
              <ArrowDownRight
                className="h-4 w-4 text-[var(--theme-text-muted)]"
                aria-hidden="true"
              />
            </a>
          </motion.div>
        </div>

        {/* Composición Asimétrica de 2 Fotografías (70% / 30% con desfase editorial) */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:mt-16 md:grid-cols-12 md:items-end md:gap-7">
          <div className="md:col-span-8">
            <ScrollParallaxImage
              src={hero.primaryImage.url}
              alt={hero.primaryImage.alt}
              aspectClass="aspect-[16/10]"
              priority={true}
              offset={16}
            />
          </div>

          <div className="hidden md:col-span-4 md:block">
            <ScrollParallaxImage
              src={hero.secondaryImage.url}
              alt={hero.secondaryImage.alt}
              aspectClass="aspect-[4/5]"
              priority={false}
              offset={-14}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
