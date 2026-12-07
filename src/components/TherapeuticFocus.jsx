import { ArrowUpRight } from "lucide-react";
import { clientConfig } from "../data/clientConfig";
import { buildWhatsAppUrl } from "../utils/whatsapp";
import { EditorialReveal, ScrollTextReveal } from "./MotionPrimitives";

export function TherapeuticFocus() {
  const { therapeuticFocus } = clientConfig;

  return (
    <section
      id="acompanamiento"
      aria-labelledby="focus-heading"
      className="border-t border-[var(--theme-text-primary)]/10 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Encabezado Editorial + Público al que acompaña */}
        <div className="grid grid-cols-1 gap-8 pb-12 lg:grid-cols-12 lg:items-end lg:pb-16">
          <ScrollTextReveal className="lg:col-span-7">
            <p className="text-xs font-medium tracking-widest uppercase text-[var(--theme-accent)]">
              {therapeuticFocus.eyebrow}
            </p>
            <h2
              id="focus-heading"
              className="mt-3 font-serif text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.15] font-normal tracking-[-0.02em] text-[var(--theme-text-primary)]"
            >
              {therapeuticFocus.title}
            </h2>
          </ScrollTextReveal>

          <div className="lg:col-span-5">
            <p className="max-w-[58ch] text-base leading-relaxed text-[var(--theme-text-muted)]">
              {therapeuticFocus.intro}
            </p>

            {/* Etiquetas sobrias de público (sin cajas pesadas) */}
            <div
              aria-label="Público atendido"
              className="mt-5 flex flex-wrap gap-2"
            >
              {therapeuticFocus.audiences.map((audience) => (
                <span
                  key={audience}
                  className="rounded-full border border-[var(--theme-text-primary)]/15 bg-[var(--theme-bg-secondary)]/70 px-3.5 py-1 text-xs font-medium text-[var(--theme-text-primary)]"
                >
                  {audience}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Grilla Editorial Abierta separada por filetes finos (cero cards con sombra) */}
        <div className="divide-y divide-[var(--theme-text-primary)]/12 border-y border-[var(--theme-text-primary)]/12">
          {therapeuticFocus.items.map((item, idx) => {
            const topicWhatsAppUrl = buildWhatsAppUrl({
              topic: item.whatsappTopic,
              source: `focus_${item.number}`,
            });

            return (
              <EditorialReveal key={item.number} index={idx}>
                <article className="group grid grid-cols-1 gap-4 py-8 transition-colors duration-200 sm:py-10 md:grid-cols-12 md:items-baseline md:gap-6">
                  {/* Número de orden */}
                  <div className="flex items-center justify-between md:col-span-2 md:block">
                    <span className="font-serif text-sm italic text-[var(--theme-accent)]">
                      {item.number}
                    </span>
                    <span className="text-xs text-[var(--theme-text-muted)] md:mt-1 md:block">
                      {item.audienceTag}
                    </span>
                  </div>

                  {/* Motivo de consulta */}
                  <h3 className="font-serif text-xl font-normal tracking-tight text-[var(--theme-text-primary)] sm:text-2xl md:col-span-4">
                    {item.title}
                  </h3>

                  {/* Descripción clínica clara */}
                  <p className="max-w-[58ch] text-sm leading-relaxed text-[var(--theme-text-muted)] sm:text-base md:col-span-4">
                    {item.description}
                  </p>

                  {/* Disparo directo a WhatsApp prearmado */}
                  <div className="pt-2 md:col-span-2 md:flex md:justify-end md:pt-0">
                    <a
                      href={topicWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[var(--theme-accent)] underline-offset-4 transition-transform duration-150 hover:underline active:scale-[0.98]"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </article>
              </EditorialReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
