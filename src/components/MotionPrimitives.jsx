import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

/**
 * TOKENS DE FÍSICA Y CURVAS (Emil Kowalski / Design Engineering)
 * - EASE_OUT: curva fuerte para entradas y respuestas táctiles inmediatas.
 * - EASE_IN_OUT: movimiento continuo dentro de pantalla.
 * - Solo se animan `transform` y `opacity` (60 FPS garantizados en móvil).
 */
export const EASE_OUT = [0.23, 1, 0.32, 1];
export const EASE_IN_OUT = [0.77, 0, 0.175, 1];
export const TACTILE_SPRING = { type: "spring", duration: 0.45, bounce: 0.15 };

/**
 * 1. IntroLoader (0.6 s pausado, desvanecimiento tipográfico suave)
 * No bloquea el scroll del body ni retrasa el LCP.
 */
export function IntroLoader({ name, credential }) {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(
      () => setVisible(false),
      shouldReduceMotion ? 150 : 620
    );
    return () => window.clearTimeout(timer);
  }, [shouldReduceMotion]);

  if (!visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0.15 : 0.35,
        delay: shouldReduceMotion ? 0 : 0.32,
        ease: EASE_OUT,
      }}
      className="pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--theme-bg-primary)] px-6 text-center"
    >
      <motion.p
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: EASE_OUT }}
        className="font-serif text-xl tracking-tight text-[var(--theme-text-primary)] sm:text-2xl"
      >
        {name}
      </motion.p>
      {credential && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.24, delay: 0.06, ease: EASE_OUT }}
          className="mt-1.5 text-xs tracking-widest uppercase text-[var(--theme-text-muted)]"
        >
          {credential}
        </motion.span>
      )}
    </motion.div>
  );
}

/**
 * 2. ScrollParallaxImage (Interacción ligada al scroll #1)
 * Desplazamiento vertical sutil dentro de un contenedor con `aspect-ratio` fijo
 * para garantizar CLS = 0 y aceleración por GPU.
 */
export function ScrollParallaxImage({
  src,
  alt,
  aspectClass = "aspect-[4/3]",
  className = "",
  priority = false,
  offset = 18,
}) {
  const containerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [-offset, offset]
  );

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden rounded-2xl bg-[var(--theme-bg-secondary)] ${aspectClass} ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        style={{ y, scale: shouldReduceMotion ? 1 : 1.07 }}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
        className="h-full w-full object-cover will-change-transform"
      />
    </div>
  );
}

/**
 * 3. ScrollTextReveal (Interacción ligada al scroll #2)
 * Revela progresivamente la opacidad y posición de una declaración clínica
 * a medida que entra en el área cómoda de lectura.
 */
export function ScrollTextReveal({ children, className = "" }) {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 88%", "start 45%"],
  });

  const opacity = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [1, 1] : [0.28, 1]
  );
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [14, 0]
  );

  return (
    <motion.div
      ref={ref}
      style={{ opacity, y }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * 4. EditorialReveal (Coreografía no uniforme de entrada)
 * Nunca usa scale(0); parte de y=12px y opacity=0 con retardo decreciente.
 */
export function EditorialReveal({
  children,
  index = 0,
  className = "",
}) {
  const shouldReduceMotion = useReducedMotion();
  // Retardo orgánico decreciente (nunca metrónomo uniforme)
  const delay = shouldReduceMotion ? 0 : Math.min(index * 0.055, 0.24);

  return (
    <motion.div
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.48,
        delay,
        ease: EASE_OUT,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
