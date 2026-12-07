import { useEffect } from "react";
import Lenis from "lenis";
import { clientConfig } from "./data/clientConfig";
import { IntroLoader } from "./components/MotionPrimitives";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { TherapeuticFocus } from "./components/TherapeuticFocus";
import { HowWeWork } from "./components/HowWeWork";
import { About } from "./components/About";
import { ContactAndFaq } from "./components/ContactAndFaq";
import { Footer } from "./components/Footer";

export function App() {
  const { theme, professional } = clientConfig;

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--theme-bg-primary", theme.bgPrimary);
    root.style.setProperty("--theme-bg-secondary", theme.bgSecondary);
    root.style.setProperty("--theme-bg-dark", theme.bgDark);
    root.style.setProperty("--theme-text-primary", theme.textPrimary);
    root.style.setProperty("--theme-text-muted", theme.textMuted);
    root.style.setProperty("--theme-accent", theme.accent);
    root.style.setProperty("--theme-accent-text", theme.accentText);

    document.title = `${professional.fullName} · ${professional.degree}`;
  }, [theme, professional]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isTouchDevice =
      "ontouchstart" in window || navigator.maxTouchPoints > 0;

    if (prefersReducedMotion || isTouchDevice || window.innerWidth < 900) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[var(--theme-bg-primary)] text-[var(--theme-text-primary)]">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[var(--theme-accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--theme-accent-text)]"
      >
        Saltar al contenido principal
      </a>

      <IntroLoader
        name={professional.fullName}
        credential={`${professional.degree} · ${professional.license}`}
      />

      <Navbar />

      <main id="contenido-principal">
        <Hero />
        <TherapeuticFocus />
        <HowWeWork />
        <About />
        <ContactAndFaq />
      </main>

      <Footer />
    </div>
  );
}

export default App;
