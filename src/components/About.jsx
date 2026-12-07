import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clientConfig } from "../data/clientConfig";
import { EditorialReveal, ScrollParallaxImage } from "./MotionPrimitives";

export function About() {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const { about, professional } = clientConfig;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Desplazamiento horizontal sutil de marca de agua tipográfica (Variante 3)
  const watermarkX = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [-28, 28]
  );

  return (
    <section
      id="sobre-mi"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-[var(--theme-bg-dark)] py-24 text-[var(--theme-bg-primary)] sm:py-32"
    >
      {/* Marca de agua editorial sutil en fondo oscuro */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center overflow-hidden select-none"
      >
        <motion.span
          style={{ x: watermarkX }}
          className="font-serif text-[clamp(4.5rem,15vw,13rem)] leading-none tracking-tight whitespace-nowrap text-current opacity-[0.045] will-change-transform"
        >
          {professional.watermarkLastName}
        </motion.span>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Retrato Natural del Profesional */}
          <div className="lg:col-span-5">
            <ScrollParallaxImage
              src={about.portrait.url}
              alt={about.portrait.alt}
              aspectClass="aspect-[4/5]"
              offset={16}
              className="bg-white/5"
            />
          </div>

          {/* Recorrido Académico, Enfoque Clínico y Matrícula */}
          <div className="lg:col-span-7">
            <EditorialReveal>
              <p className="text-xs font-medium tracking-widest uppercase opacity-75">
                {about.eyebrow}
              </p>
              <h2
                id="about-heading"
                className="mt-3 font-serif text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.15] font-normal tracking-[-0.02em]"
              >
                {about.title}
              </h2>

              <div className="mt-6 space-y-4">
                {about.paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="max-w-[60ch] text-base leading-relaxed opacity-85 sm:text-lg"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Credenciales y Matrícula Verificada */}
              <dl className="mt-10 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-current/15 pt-8 sm:grid-cols-2">
                {about.credentials.map((item) => (
                  <div key={item.label}>
                    <dt className="text-xs tracking-wider uppercase opacity-65">
                      {item.label}
                    </dt>
                    <dd className="mt-1 font-serif text-base font-normal sm:text-lg">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
