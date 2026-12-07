/**
 * ARCHIVO CENTRAL DE CONFIGURACIÓN DEL CLIENTE (ÚNICA FUENTE DE VERDAD)
 * Personalizá este archivo en 15 minutos para clonar el sitio a un nuevo profesional.
 * Ningún componente JSX contiene textos, colores, teléfonos, matrículas ni URLs hardcodeadas.
 */

export const clientConfig = {
  // 1. PALETA DINÁMICA (Se inyecta en :root desde App.jsx)
  // Variante 3: Refugio Terracota & Luz Natural (Contraste >= 4.5:1 garantizado)
  theme: {
    bgPrimary: "#F8F5F0",     // Marfil cálido papel
    bgSecondary: "#EFE9E0",   // Arcilla clara de superficie
    bgDark: "#26231F",        // Tierra sombra profunda (bloque Sobre mí a sangre)
    textPrimary: "#221F1B",   // Sepia oscuro (contraste 14.2:1)
    textMuted: "#635B52",     // Topo cálido (contraste 5.2:1)
    accent: "#7A4B3A",        // Terracota apagado (contraste 6.1:1 con accentText)
    accentText: "#F8F5F0",    // Marfil claro sobre acento
  },

  // 2. DATOS DEL PROFESIONAL Y CREDENCIALES
  professional: {
    fullName: "Lic. Clara Mendizábal",
    shortName: "Clara Mendizábal",
    watermarkLastName: "Mendizábal", // Marca de agua sutil en el bloque oscuro
    degree: "Licenciada en Psicología · UBA",
    license: "M.N. 64.812 · M.P. 82.190",
    modalitySummary: "Presencial en Palermo, CABA · Online",
    city: "Palermo, Buenos Aires",
    addressReference: "Zona Plaza Armenia, Palermo (dirección exacta al coordinar entrevista)",
    instagramUrl: "https://instagram.com",
    linkedinUrl: "https://linkedin.com",
  },

  // 3. CONTACTO Y WHATSAPP (Cero precios, promociones ni urgencia comercial)
  contact: {
    whatsappNumber: "5491100000000", // Formato internacional sin '+' ni espacios
    email: "contacto@consultoriomendizabal.com.ar",
    defaultGreeting:
      "Hola Lic. Clara Mendizábal, me gustaría consultar disponibilidad para una primera entrevista.",
    modalities: ["Presencial (Palermo)", "Online (Videollamada)"],
    timeSlots: ["Mañana (9 a 13 hs)", "Tarde (14 a 19 hs)", "Indistinto"],
  },

  // 4. NAVEGACIÓN
  navigation: {
    links: [
      { label: "Acompañamiento", href: "#acompanamiento" },
      { label: "Cómo trabajamos", href: "#proceso" },
      { label: "Sobre mí", href: "#sobre-mi" },
      { label: "Preguntas frecuentes", href: "#preguntas" },
    ],
    ctaLabel: "Primera entrevista",
  },

  // 5. HERO ASIMÉTRICO DE CONTENCIÓN (2 fotografías editoriales)
  hero: {
    eyebrow: "Psicología Clínica · Atención a Adultos y Adolescentes",
    headlineLead: "Un espacio tranquilo para",
    headlineItalic: "ordenar lo que pesa",
    headlineEnd: "y construir tu propio ritmo.",
    subheadline:
      "Acompañamiento psicológico con encuadre ético, escucha activa y herramientas clínicas adaptadas a tu momento vital, sin apuros ni fórmulas estandarizadas.",
    primaryCtaLabel: "Consultar disponibilidad para primera entrevista",
    secondaryCtaLabel: "Conocer cómo es el proceso",
    secondaryCtaHref: "#proceso",
    // [REEMPLAZAR FOTO #1]: Consultorio luminoso real del profesional
    primaryImage: {
      url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
      alt: "Espacio de consultorio luminoso con luz natural y sillones cálidos",
    },
    // [REEMPLAZAR FOTO #2]: Detalle orgánico / biblioteca / luz tranquila del espacio
    secondaryImage: {
      url: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=85",
      alt: "Rincón sereno con luz natural entrando por la ventana",
    },
  },

  // 6. ÁREAS DE ACOMPAÑAMIENTO Y PÚBLICO (Grilla editorial abierta)
  therapeuticFocus: {
    eyebrow: "Áreas de acompañamiento",
    title: "Motivos de consulta y espacios de trabajo",
    intro:
      "Cada proceso comienza escuchando tu situación particular. Podés iniciar una consulta directa sobre cualquiera de estos ejes.",
    audiences: ["Adultos", "Adolescentes", "Parejas", "Orientación familiar"],
    items: [
      {
        number: "01",
        title: "Ansiedad, agotamiento y estrés sostenido",
        audienceTag: "Adultos · Jóvenes",
        description:
          "Abordaje de estados de alerta constante, dificultad para descansar, sobrecarga laboral o académica y sensación de desborde cotidiano.",
        ctaLabel: "Consultar por este motivo",
        whatsappTopic: "ansiedad y agotamiento cotidiano",
      },
      {
        number: "02",
        title: "Duelos, separaciones y transiciones vitales",
        audienceTag: "Adultos",
        description:
          "Acompañamiento frente a pérdidas afectivas, mudanzas, cambios profesionales o etapas donde lo conocido deja de sostener.",
        ctaLabel: "Consultar por este motivo",
        whatsappTopic: "duelos o transiciones vitales",
      },
      {
        number: "03",
        title: "Vínculos, comunicación y terapia de pareja",
        audienceTag: "Parejas · Individual",
        description:
          "Un espacio cuidado para revisar dinámicas repetitivas, establecer límites saludables y habilitar diálogos difíciles.",
        ctaLabel: "Consultar por este motivo",
        whatsappTopic: "vínculos o consulta de pareja",
      },
      {
        number: "04",
        title: "Acompañamiento a adolescentes y orientación",
        audienceTag: "Adolescentes · Padres",
        description:
          "Escucha confidencial para jóvenes atravesando cambios emocionales o vocacionales, junto con instancias de orientación a madres y padres.",
        ctaLabel: "Consultar por este motivo",
        whatsappTopic: "acompañamiento para adolescentes u orientación",
      },
    ],
  },

  // 7. SECCIÓN STICKY: CÓMO ES EL PROCESO (Baja la ansiedad del primer paso)
  process: {
    eyebrow: "Cómo trabajamos",
    title: "El primer paso no exige tener todo claro.",
    description:
      "Sabemos que pedir ayuda suele venir acompañado de dudas. Por eso organizamos el inicio en tres momentos simples, claros y confidenciales.",
    ethicalNote:
      "Todas las conversaciones y encuentros están resguardados por el secreto profesional establecido en el Código de Ética.",
    steps: [
      {
        stepNumber: "Etapa 01",
        title: "Primer contacto por mensaje",
        summary:
          "Nos escribís por WhatsApp indicando tu preferencia de modalidad (presencial u online) y franja horaria. Respondemos personalmente dentro de las 24 horas hábiles.",
      },
      {
        stepNumber: "Etapa 02",
        title: "Entrevista inicial y encuadre",
        summary:
          "Un primer encuentro de 45 a 50 minutos para conocernos, conversar sobre lo que te trae a consulta, despejar dudas sobre la forma de trabajo y evaluar juntos cómo seguir.",
      },
      {
        stepNumber: "Etapa 03",
        title: "Continuidad presencial u online",
        summary:
          "Definimos una frecuencia acorde a tu proceso (habitualmente semanal), sosteniendo un espacio estable tanto en el consultorio de Palermo como por videollamada.",
      },
    ],
  },

  // 8. SOBRE EL/LA PROFESIONAL (Bloque a sangre oscuro · Foto #3)
  about: {
    eyebrow: "Sobre mí",
    title: "Rigor clínico y cercanía humana",
    paragraphs: [
      "Soy Licenciada en Psicología egresada de la Universidad de Buenos Aires, con formación de posgrado en clínica de adultos y abordajes integrativos basados en evidencia.",
      "Entiendo la terapia como un artesanado compartido: un lugar donde poner en palabras aquello que cuesta nombrar, sin juicios, con respeto por los tiempos subjetivos de cada persona.",
    ],
    credentials: [
      { label: "Formación de grado", value: "Licenciatura en Psicología — UBA" },
      { label: "Enfoque clínico", value: "Psicoterapia Integrativa y Cognitivo-Conductual" },
      { label: "Posgrado", value: "Especialización en Trastornos de Ansiedad y Vínculos" },
      { label: "Matrículas habilitantes", value: "M.N. 64.812 · M.P. 82.190" },
    ],
    // [REEMPLAZAR FOTO #3]: Retrato natural y sereno del profesional
    portrait: {
      url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1000&q=85",
      alt: "Retrato profesional de la Lic. Clara Mendizábal en luz natural",
    },
  },

  // 9. SELECTOR DE PRIMERA CONSULTA + PREGUNTAS FRECUENTES (Foto #4 opcional)
  consultationAndFaq: {
    eyebrow: "Primera entrevista",
    title: "Coordinemos un primer encuentro",
    subtitle:
      "Seleccioná tus preferencias para abrir WhatsApp con un mensaje ya preparado. Podés editarlo libremente antes de enviarlo.",
    formLabels: {
      modality: "Modalidad preferida",
      timeSlot: "Franja horaria habitual",
      briefReason: "Motivo breve o consulta (opcional)",
      briefReasonPlaceholder: "Ej.: Quisiera consultar disponibilidad para comenzar terapia individual...",
      submitLabel: "Abrir chat en WhatsApp",
      privacyFootnote: "Sin compromiso de continuidad · Respuesta personalizada.",
    },
    faqTitle: "Preguntas frecuentes",
    faqs: [
      {
        question: "¿Cuánto dura cada sesión y con qué frecuencia se realiza?",
        answer:
          "Los encuentros tienen una duración aproximada de 45 a 50 minutos. La frecuencia habitual al iniciar un proceso es semanal, aunque se evalúa y acuerda caso por caso según las necesidades clínicas.",
      },
      {
        question: "¿La modalidad online tiene la misma validez que la presencial?",
        answer:
          "Sí. La atención por videollamada mantiene exactamente el mismo encuadre, duración y confidencialidad que el consultorio presencial. Solo requiere un espacio tranquilo y conexión estable.",
      },
      {
        question: "¿Cómo funciona la confidencialidad y el secreto profesional?",
        answer:
          "Todo lo conversado desde el primer mensaje hasta cada entrevista está estrictamente protegido por el secreto profesional vigente por ley y por los códigos de ética psicológica.",
      },
      {
        question: "¿Qué pasa si nunca hice terapia antes?",
        answer:
          "No necesitás preparar un discurso ni saber por dónde empezar. La primera entrevista está pensada precisamente para acompañarte con preguntas claras y construir juntos el motivo de consulta.",
      },
    ],
    // [REEMPLAZAR FOTO #4]: Detalle arquitectónico o textura tranquila para el cierre
    closingImage: {
      url: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1000&q=85",
      alt: "Detalle cálido de madera y luz suave en el espacio de atención",
    },
  },

  // 10. FOOTER
  footer: {
    ethicalDisclaimer:
      "Este sitio tiene fines exclusivamente informativos. Ante una situación de urgencia o crisis aguda en salud mental, comunicate de inmediato con la línea gratuita de atención en crisis de tu jurisdicción (en CABA: 135 · Todo el país: (011) 5275-1135) o acudí a la guardia hospitalaria más cercana.",
    copyrightSuffix: "Todos los derechos reservados.",
  },
};
