import type { HeroVariant, ThemeKey } from "./themePresets";

export type ServiceIconName =
  | "wrench"
  | "shield-check"
  | "droplets"
  | "disc"
  | "cpu"
  | "gauge";

export type BookingServiceKey =
  | "Pre-ITV"
  | "Revisión"
  | "Avería"
  | "Frenos"
  | "Diagnosis";

export interface ClientService {
  index: string;
  title: string;
  description: string;
  specTag: string;
  icon: ServiceIconName;
  bookingPreset: BookingServiceKey;
}

export interface ClientReview {
  author: string;
  initials: string;
  rating: 5 | 4;
  dateLabel: string;
  serviceTag: string;
  text: string;
}

export interface ClientImageSlot {
  src: string | null; // Sustituir null por ruta local o URL verificada
  alt: string;
  recommendedSize: string;
  unsplashQuery: string;
  label: string;
}

export interface BookingSlotOption {
  id: "manana" | "tarde";
  label: "Mañana" | "Tarde";
  hoursHint: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  detail: string;
}

export interface OpeningHourRow {
  days: string;
  hours: string;
  note?: string;
}

export interface ClientConfig {
  // Control visual y plantilla (cambiar aquí para clonar a otro taller en 5 min)
  theme: ThemeKey;
  heroVariant: HeroVariant;

  // Identidad y ubicación
  businessName: string;
  businessTagline: string;
  niche: string;
  city: string;
  neighborhood: string;
  neighborhoodShort: string;
  foundedYear: number;
  experienceLabel: string;

  // Hero & propuesta de valor
  heroHeadlineLines: string[];
  subheadline: string;
  primaryCtaLabel: string;

  // Contacto y WhatsApp
  phoneDisplay: string;
  phoneShort: string;
  phoneHref: string;
  whatsappNumber: string; // Dígitos sin "+"
  whatsappMessage: string;

  // Dirección y horarios
  address: string;
  addressShort: string;
  coordinatesLabel: string;
  openingHours: OpeningHourRow[];

  // Prueba social Google
  googleRating: string;
  reviewCount: number;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;

  // Ticker de marcas y estándares
  marqueeItems: string[];

  // Servicios y constructor de cita
  services: ClientService[];
  bookingServices: BookingServiceKey[];
  bookingSlots: BookingSlotOption[];

  // Diferenciadores y proceso
  differentiators: { title: string; detail: string }[];
  processSteps: ProcessStep[];

  // Reseñas
  reviews: ClientReview[];

  // Imágenes
  images: {
    hero: ClientImageSlot;
    workshopDetail: ClientImageSlot;
  };

  // Datos legales (LSSI-CE / RGPD)
  legal: {
    legalEntity: string;
    nifPlaceholder: string;
    emailPlaceholder: string;
  };
}

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;
}

export const clientConfig: ClientConfig = {
  theme: "swiss-precision",
  heroVariant: "split",

  businessName: "Only Gas CLL",
  businessTagline: "Taller mecánico en Delicias, Valladolid",
  niche: "Taller mecánico multimarca",
  city: "Valladolid",
  neighborhood: "Barrio de Delicias",
  neighborhoodShort: "Delicias",
  foundedYear: 2018,
  experienceLabel: "En Valladolid desde 2018",

  heroHeadlineLines: [
    "Mecánica de precisión",
    "en el barrio de Delicias.",
  ],
  subheadline:
    "Taller independiente multimarca en la calle Carmelo, 12 (Valladolid). Diagnosis clara, presupuesto previo sin sorpresas y recambios de primeras marcas desde 2018.",
  primaryCtaLabel: "Pedir cita por WhatsApp",

  phoneDisplay: "+34 678 18 78 88",
  phoneShort: "678 18 78 88",
  phoneHref: "tel:+34678187888",
  whatsappNumber: "34678187888",
  whatsappMessage:
    "Hola, me gustaría pedir cita en Only Gas CLL para revisar mi coche. ¿Qué disponibilidad tenéis?",

  address: "C. Carmelo, 12, 47013 Valladolid (Barrio de Delicias)",
  addressShort: "C. Carmelo, 12 · 47013 Valladolid",
  coordinatesLabel: "41.6407° N · 4.7165° W",
  // Horario continuo verificado en directorios locales de Valladolid; ajustar si Google Maps cambia
  openingHours: [
    {
      days: "Lunes a viernes",
      hours: "08:00 – 16:00",
      note: "Horario continuo sin cierre al mediodía",
    },
    {
      days: "Sábados y domingos",
      hours: "Cerrado",
    },
  ],

  googleRating: "4,6",
  reviewCount: 131,
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Only+Gas+Calle+Carmelo+12+47013+Valladolid",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=Only+Gas,+Calle+Carmelo+12,+47013+Valladolid&output=embed",

  marqueeItems: [
    "Volkswagen",
    "Audi",
    "BMW",
    "SEAT",
    "Mercedes-Benz",
    "Peugeot",
    "Renault",
    "Bosch",
    "Brembo",
    "Mann-Filter",
    "Diagnosis multimarca",
    "Recambios de primeras marcas",
  ],

  services: [
    {
      index: "01",
      title: "Mecánica general y mantenimiento",
      description:
        "Reparaciones de motor, distribución, embrague y mantenimiento integral siguiendo las especificaciones del fabricante.",
      specTag: "MULTIMARCA · GARANTÍA",
      icon: "wrench",
      bookingPreset: "Revisión",
    },
    {
      index: "02",
      title: "Revisión Pre-ITV",
      description:
        "Comprobación completa de emisiones, alumbrado, holguras, frenada y seguridad para pasar la ITV a la primera.",
      specTag: "CONTROL DE PUNTOS CLAVE",
      icon: "shield-check",
      bookingPreset: "Pre-ITV",
    },
    {
      index: "03",
      title: "Cambio de aceite y filtros",
      description:
        "Lubricantes homologados y filtros de primeras marcas para proteger el motor y alargar la vida útil del vehículo.",
      specTag: "ACEITE HOMOLOGADO",
      icon: "droplets",
      bookingPreset: "Revisión",
    },
    {
      index: "04",
      title: "Frenos y suspensión",
      description:
        "Sustitución de pastillas, discos, líquido de frenos, amortiguadores y silentblocks con ajuste de par preciso.",
      specTag: "SEGURIDAD ACTIVA",
      icon: "disc",
      bookingPreset: "Frenos",
    },
    {
      index: "05",
      title: "Diagnosis electrónica multimarca",
      description:
        "Lectura avanzada de centralitas, detección de fallos en inyección, ABS o airbag y borrado tras reparación real.",
      specTag: "TELEMETRÍA OBD-II",
      icon: "cpu",
      bookingPreset: "Diagnosis",
    },
    {
      index: "06",
      title: "Neumáticos y puesta a punto",
      description:
        "Montaje, equilibrado de precisión, revisión de presiones y puesta a punto estacional para coche y moto.",
      specTag: "MONTAJE Y EQUILIBRADO",
      icon: "gauge",
      bookingPreset: "Avería",
    },
  ],

  bookingServices: ["Pre-ITV", "Revisión", "Avería", "Frenos", "Diagnosis"],

  bookingSlots: [
    {
      id: "manana",
      label: "Mañana",
      hoursHint: "08:00 – 12:30",
    },
    {
      id: "tarde",
      label: "Tarde",
      hoursHint: "12:30 – 16:00",
    },
  ],

  differentiators: [
    {
      title: "En Valladolid desde 2018",
      detail:
        "Ocho años resolviendo averías diarias a vecinos de Delicias y conductores de toda la ciudad.",
    },
    {
      title: "Horario continuo de 08:00 a 16:00",
      detail:
        "No cerramos al mediodía para que puedas dejar o recoger tu coche con comodidad antes o después de comer.",
    },
    {
      title: "Presupuesto previo sin sorpresas",
      detail:
        "Te explicamos la avería con claridad y acordamos el importe antes de tocar una sola pieza.",
    },
    {
      title: "Recambios de primeras marcas",
      detail:
        "Trabajamos con componentes Bosch, Brembo y Mann-Filter para garantizar fiabilidad real en carretera.",
    },
  ],

  processSteps: [
    {
      number: "01",
      title: "Diagnóstico claro",
      summary: "Comprobación directa sin rodeos ni piezas cambiadas al azar.",
      detail:
        "Escuchamos lo que notas al volante, conectamos equipo de diagnosis si hace falta y revisamos el origen exacto del fallo.",
    },
    {
      number: "02",
      title: "Presupuesto previo sin sorpresas",
      summary: "Explicación transparente y precio cerrado antes de reparar.",
      detail:
        "Te llamamos o escribimos por WhatsApp con el desglose real de mano de obra y recambios. Solo empezamos cuando nos das el visto bueno.",
    },
    {
      number: "03",
      title: "Entrega puntual",
      summary: "Vehículo listo en el plazo acordado y con control final.",
      detail:
        "Verificamos el apriete, los niveles y la prueba dinámica para que salgas de la calle Carmelo con total tranquilidad.",
    },
  ],

  // Sustituir por reseñas textuales literales adicionales de Google Maps cuando se actualicen
  reviews: [
    {
      author: "Miguel Surarez",
      initials: "MS",
      rating: 5,
      dateLabel: "Reseña en Google",
      serviceTag: "Mecánica general",
      text: "Muy profesional y muy buen trabajador el mejor taller donde e podido llevar mi coche. GRACIAS!!!",
    },
    {
      author: "Paula Camilia Levia",
      initials: "PL",
      rating: 5,
      dateLabel: "Reseña en Google",
      serviceTag: "Taller multimarca",
      text: "Para mí el mejor taller de Valladolid, su personal muy profesional, son rápidos y honestos.",
    },
  ],

  images: {
    hero: {
      src: "./images/onlygas-interior.jpg",
      alt: "Interior del taller Only Gas CLL en Valladolid con vehículos en zona de elevadores y carro de herramientas",
      recommendedSize: "1600 × 900 px (16:9)",
      unsplashQuery: "clean european auto mechanic workshop engine bay overhead",
      label: "Foto principal del taller",
    },
    workshopDetail: {
      src: "./images/onlygas-facade.jpg",
      alt: "Fachada y acceso del taller Only Gas CLL en C. Carmelo, 12, Valladolid",
      recommendedSize: "1200 × 900 px (4:3)",
      unsplashQuery: "car brake disc rotor mechanic workshop close up",
      label: "Acceso y boxes del taller",
    },
  },

  legal: {
    legalEntity: "Only Gas CLL",
    nifPlaceholder: "B-XXXXXXXX",
    emailPlaceholder: "contacto@onlygasvalladolid.es",
  },
};
