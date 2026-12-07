import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { clientConfig } from "../data/clientConfig";
import { buildWhatsAppUrl } from "../utils/whatsapp";
import { EASE_OUT } from "./MotionPrimitives";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { professional, navigation } = clientConfig;

  const primaryWhatsAppUrl = buildWhatsAppUrl({
    source: "navbar_cta",
  });

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--theme-text-primary)]/10 bg-[var(--theme-bg-primary)]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        {/* Identidad del profesional */}
        <a
          href="#"
          className="group flex flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--theme-accent)]"
        >
          <span className="font-serif text-lg font-medium tracking-tight text-[var(--theme-text-primary)] sm:text-xl">
            {professional.fullName}
          </span>
          <span className="text-[11px] tracking-wide text-[var(--theme-text-muted)]">
            {professional.degree} · {professional.license}
          </span>
        </a>

        {/* Navegación Desktop */}
        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-8 md:flex"
        >
          {navigation.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[var(--theme-text-muted)] transition-colors duration-200 hover:text-[var(--theme-text-primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--theme-accent)]"
            >
              {link.label}
            </a>
          ))}

          <a
            href={primaryWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[var(--theme-accent)] px-5 py-2.5 text-sm font-medium text-[var(--theme-accent-text)] transition-transform duration-150 ease-out hover:opacity-95 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
          >
            <span>{navigation.ctaLabel}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </nav>

        {/* Botón Menú Móvil (44x44px mínimo) */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-panel"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--theme-text-primary)]/15 text-[var(--theme-text-primary)] transition-transform duration-150 active:scale-[0.97] md:hidden"
        >
          {menuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Panel Desplegable Móvil */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -6 }}
            transition={{ duration: 0.22, ease: EASE_OUT }}
            className="border-b border-[var(--theme-text-primary)]/10 bg-[var(--theme-bg-primary)] px-5 pt-3 pb-6 md:hidden"
          >
            <nav
              aria-label="Navegación móvil"
              className="flex flex-col divide-y divide-[var(--theme-text-primary)]/10"
            >
              {navigation.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[48px] items-center justify-between text-base text-[var(--theme-text-primary)]"
                >
                  <span>{link.label}</span>
                </a>
              ))}
            </nav>

            <div className="mt-5">
              <a
                href={primaryWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[var(--theme-accent)] px-5 py-3 text-sm font-medium text-[var(--theme-accent-text)] transition-transform duration-150 active:scale-[0.98]"
              >
                <span>{navigation.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
