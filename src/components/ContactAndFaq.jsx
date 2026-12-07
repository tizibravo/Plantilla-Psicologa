import { useState } from "react";
import { ArrowUpRight, ChevronDown, MapPin } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { clientConfig } from "../data/clientConfig";
import { buildWhatsAppUrl } from "../utils/whatsapp";
import { EASE_OUT, EditorialReveal, ScrollParallaxImage } from "./MotionPrimitives";

export function ContactAndFaq() {
  const shouldReduceMotion = useReducedMotion();
  const { contact, consultationAndFaq, professional } = clientConfig;

  const [selectedModality, setSelectedModality] = useState(
    contact.modalities[0] || ""
  );
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(
    contact.timeSlots[0] || ""
  );
  const [briefReason, setBriefReason] = useState("");
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const composedWhatsAppUrl = buildWhatsAppUrl({
    modality: selectedModality,
    timeSlot: selectedTimeSlot,
    topic: briefReason.trim() || undefined,
    source: "consultation_selector",
  });

  const toggleFaq = (idx) => {
    setOpenFaqIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section
      id="contacto"
      aria-labelledby="consultation-heading"
      className="py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Columna Izquierda: Selector Discreto de Primera Consulta por WhatsApp */}
          <div className="lg:col-span-6">
            <EditorialReveal>
              <p className="text-xs font-medium tracking-widest uppercase text-[var(--theme-accent)]">
                {consultationAndFaq.eyebrow}
              </p>
              <h2
                id="consultation-heading"
                className="mt-3 font-serif text-[clamp(1.9rem,3.5vw,2.85rem)] leading-[1.15] font-normal tracking-[-0.02em] text-[var(--theme-text-primary)]"
              >
                {consultationAndFaq.title}
              </h2>
              <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-[var(--theme-text-muted)]">
                {consultationAndFaq.subtitle}
              </p>

              <div className="mt-8 space-y-6 rounded-2xl border border-[var(--theme-text-primary)]/12 bg-[var(--theme-bg-secondary)]/55 p-6 sm:p-8">
                {/* Selector de Modalidad */}
                <div>
                  <span className="block text-xs font-medium tracking-wider uppercase text-[var(--theme-text-muted)]">
                    {consultationAndFaq.formLabels.modality}
                  </span>
                  <div
                    role="group"
                    aria-label={consultationAndFaq.formLabels.modality}
                    className="mt-2.5 flex flex-wrap gap-2.5"
                  >
                    {contact.modalities.map((modality) => {
                      const active = selectedModality === modality;
                      return (
                        <button
                          key={modality}
                          type="button"
                          onClick={() => setSelectedModality(modality)}
                          aria-pressed={active}
                          className={`min-h-[44px] rounded-full border px-4 py-2 text-sm transition-all duration-150 ease-out active:scale-[0.98] ${
                            active
                              ? "border-[var(--theme-accent)] bg-[var(--theme-accent)] font-medium text-[var(--theme-accent-text)]"
                              : "border-[var(--theme-text-primary)]/18 bg-[var(--theme-bg-primary)] text-[var(--theme-text-primary)] hover:border-[var(--theme-text-primary)]/40"
                          }`}
                        >
                          {modality}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Selector de Franja Horaria */}
                <div>
                  <span className="block text-xs font-medium tracking-wider uppercase text-[var(--theme-text-muted)]">
                    {consultationAndFaq.formLabels.timeSlot}
                  </span>
                  <div
                    role="group"
                    aria-label={consultationAndFaq.formLabels.timeSlot}
                    className="mt-2.5 flex flex-wrap gap-2.5"
                  >
                    {contact.timeSlots.map((slot) => {
                      const active = selectedTimeSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedTimeSlot(slot)}
                          aria-pressed={active}
                          className={`min-h-[44px] rounded-full border px-4 py-2 text-sm transition-all duration-150 ease-out active:scale-[0.98] ${
                            active
                              ? "border-[var(--theme-accent)] bg-[var(--theme-accent)] font-medium text-[var(--theme-accent-text)]"
                              : "border-[var(--theme-text-primary)]/18 bg-[var(--theme-bg-primary)] text-[var(--theme-text-primary)] hover:border-[var(--theme-text-primary)]/40"
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Motivo Breve Opcional */}
                <div>
                  <label
                    htmlFor="brief-reason-input"
                    className="block text-xs font-medium tracking-wider uppercase text-[var(--theme-text-muted)]"
                  >
                    {consultationAndFaq.formLabels.briefReason}
                  </label>
                  <textarea
                    id="brief-reason-input"
                    rows={3}
                    value={briefReason}
                    onChange={(e) => setBriefReason(e.target.value)}
                    placeholder={
                      consultationAndFaq.formLabels.briefReasonPlaceholder
                    }
                    className="mt-2.5 w-full rounded-xl border border-[var(--theme-text-primary)]/18 bg-[var(--theme-bg-primary)] px-4 py-3 text-sm text-[var(--theme-text-primary)] placeholder:text-[var(--theme-text-muted)]/70 focus:border-[var(--theme-accent)] focus:outline-none"
                  />
                </div>

                {/* Acción Principal a WhatsApp */}
                <div>
                  <a
                    href={composedWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[var(--theme-accent)] px-6 py-3.5 text-sm font-medium text-[var(--theme-accent-text)] transition-transform duration-150 ease-out hover:opacity-95 active:scale-[0.98]"
                  >
                    <span>{consultationAndFaq.formLabels.submitLabel}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <p className="mt-3 text-center text-xs text-[var(--theme-text-muted)]">
                    {consultationAndFaq.formLabels.privacyFootnote}
                  </p>
                </div>

                {/* Referencia geográfica discreta */}
                <div className="flex items-start gap-2.5 border-t border-[var(--theme-text-primary)]/10 pt-4 text-xs text-[var(--theme-text-muted)]">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--theme-accent)]"
                    aria-hidden="true"
                  />
                  <span>{professional.addressReference}</span>
                </div>
              </div>
            </EditorialReveal>
          </div>

          {/* Columna Derecha: Preguntas Frecuentes + Fotografía de cierre */}
          <div id="preguntas" className="lg:col-span-6">
            <EditorialReveal index={1}>
              <h3 className="font-serif text-2xl font-normal tracking-tight text-[var(--theme-text-primary)] sm:text-3xl">
                {consultationAndFaq.faqTitle}
              </h3>

              <div className="mt-6 divide-y divide-[var(--theme-text-primary)]/12 border-y border-[var(--theme-text-primary)]/12">
                {consultationAndFaq.faqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  const panelId = `faq-panel-${idx}`;
                  const buttonId = `faq-trigger-${idx}`;

                  return (
                    <div key={faq.question} className="py-1">
                      <h4>
                        <button
                          id={buttonId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => toggleFaq(idx)}
                          className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left font-serif text-base font-normal text-[var(--theme-text-primary)] transition-colors hover:text-[var(--theme-accent)] sm:text-lg"
                        >
                          <span>{faq.question}</span>
                          <ChevronDown
                            aria-hidden="true"
                            className={`h-4 w-4 shrink-0 text-[var(--theme-text-muted)] transition-transform duration-200 ${
                              isOpen ? "rotate-180" : "rotate-0"
                            }`}
                          />
                        </button>
                      </h4>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={panelId}
                            role="region"
                            aria-labelledby={buttonId}
                            initial={{
                              opacity: 0,
                              height: shouldReduceMotion ? "auto" : 0,
                            }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{
                              opacity: 0,
                              height: shouldReduceMotion ? "auto" : 0,
                            }}
                            transition={{ duration: 0.24, ease: EASE_OUT }}
                            className="overflow-hidden"
                          >
                            <p className="max-w-[58ch] pb-5 text-sm leading-relaxed text-[var(--theme-text-muted)] sm:text-base">
                              {faq.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              {/* Foto #4 de cierre orgánico */}
              {consultationAndFaq.closingImage?.url && (
                <div className="mt-10">
                  <ScrollParallaxImage
                    src={consultationAndFaq.closingImage.url}
                    alt={consultationAndFaq.closingImage.alt}
                    aspectClass="aspect-[16/9]"
                    offset={12}
                  />
                </div>
              )}
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
