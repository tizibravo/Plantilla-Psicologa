import { ShieldCheck } from "lucide-react";
import { clientConfig } from "../data/clientConfig";
import { EditorialReveal, ScrollTextReveal } from "./MotionPrimitives";

export function HowWeWork() {
  const { process } = clientConfig;

  return (
    <section
      id="proceso"
      aria-labelledby="process-heading"
      className="border-t border-[var(--theme-text-primary)]/10 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Columna Izquierda Fija en Desktop (position: sticky) */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <ScrollTextReveal>
                <p className="text-xs font-medium tracking-widest uppercase text-[var(--theme-accent)]">
                  {process.eyebrow}
                </p>
                <h2
                  id="process-heading"
                  className="mt-3 font-serif text-[clamp(1.9rem,3.5vw,2.85rem)] leading-[1.15] font-normal tracking-[-0.02em] text-[var(--theme-text-primary)]"
                >
                  {process.title}
                </h2>
                <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-[var(--theme-text-muted)]">
                  {process.description}
                </p>
              </ScrollTextReveal>

              {/* Nota de confidencialidad y respaldo ético */}
              <div className="mt-8 flex items-start gap-3.5 rounded-2xl border border-[var(--theme-text-primary)]/10 bg-[var(--theme-bg-secondary)]/60 p-4 sm:p-5">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--theme-accent)]"
                  aria-hidden="true"
                />
                <p className="text-xs leading-relaxed text-[var(--theme-text-muted)] sm:text-sm">
                  {process.ethicalNote}
                </p>
              </div>
            </div>
          </div>

          {/* Columna Derecha: 3 Etapas claras sobre superficie arena tibio */}
          <div className="flex flex-col gap-5 sm:gap-6 lg:col-span-7">
            {process.steps.map((step, idx) => (
              <EditorialReveal key={step.stepNumber} index={idx}>
                <article className="rounded-2xl bg-[var(--theme-bg-secondary)] p-7 sm:p-9">
                  <span className="font-serif text-xs italic tracking-wide text-[var(--theme-accent)] sm:text-sm">
                    {step.stepNumber}
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-normal tracking-tight text-[var(--theme-text-primary)] sm:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-[var(--theme-text-muted)] sm:text-base">
                    {step.summary}
                  </p>
                </article>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
