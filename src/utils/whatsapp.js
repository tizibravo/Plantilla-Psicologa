import { clientConfig } from "../data/clientConfig";

/**
 * Construye el enlace de WhatsApp prearmado con soporte para parámetros UTM
 * y dispara eventos listos para GA4 / Meta Pixel sin bloquear la navegación.
 */
export function buildWhatsAppUrl({
  customMessage,
  modality,
  timeSlot,
  topic,
  source = "cta_general",
} = {}) {
  const { whatsappNumber, defaultGreeting } = clientConfig.contact;
  const cleanPhone = String(whatsappNumber).replace(/\D/g, "");

  let message = customMessage || defaultGreeting;

  if (!customMessage && (modality || timeSlot || topic)) {
    const parts = [
      `Hola ${clientConfig.professional.fullName}, me gustaría consultar disponibilidad para una primera entrevista.`,
    ];
    if (modality) parts.push(`• Modalidad: ${modality}`);
    if (timeSlot) parts.push(`• Franja horaria: ${timeSlot}`);
    if (topic) parts.push(`• Motivo: ${topic}`);
    message = parts.join("\n");
  }

  // Captura de parámetros UTM si existen en la URL actual
  if (typeof window !== "undefined") {
    const params = new URLSearchParams(window.location.search);
    const utmSource = params.get("utm_source");
    const utmCampaign = params.get("utm_campaign");
    if (utmSource || utmCampaign) {
      const refTag = [utmSource, utmCampaign].filter(Boolean).join(" / ");
      message += `\n\n(Ref: ${refTag})`;
    }

    // Hook de analítica listo para GA4 (gtag) y Meta Pixel (fbq)
    try {
      if (typeof window.gtag === "function") {
        window.gtag("event", "whatsapp_click", {
          event_category: "engagement",
          event_label: source,
          modality: modality || "no_especificada",
        });
      }
      if (typeof window.fbq === "function") {
        window.fbq("track", "Contact", { content_name: source });
      }
    } catch {
      // Silencioso si hay bloqueadores de scripts
    }
  }

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}
