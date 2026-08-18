import type { LucideIcon } from "lucide-react";
import {
  BatteryCharging,
  Cpu,
  Flame,
  Gauge,
  Radar,
  Ruler,
  ShieldCheck,
  Thermometer,
  Wind,
  Zap,
} from "lucide-react";

export const siteConfig = {
  name: "Inprotel",
  tagline: "Liderazgo en Proyectos de Misión Crítica",
  description:
    "Inprotel se destaca por sus recursos humanos, capacitados y con experiencia sobresaliente en el sector de infraestructura y telecomunicaciones, donde la alta calidad y la experiencia de los clientes es fundamental en el desarrollo de proyectos y prestación de servicios.",
  address: "Módulo 4G, Club Terraza 2c, 750m Sur, Managua, Nicaragua",
  phone: "+505 5870-6800",
  phoneHref: "tel:+50558706800",
  email: "gerencia@inprotel.net",
};

export const navLinks = [
  { label: "Acerca", href: "#acerca" },
  { label: "Servicios", href: "#servicios" },
  { label: "Productos", href: "#productos" },
  { label: "Contacto", href: "#contacto" },
];

export type Service = {
  icon: LucideIcon;
  title: string;
  index: string;
  description: string;
  points: string[];
};

export const services: Service[] = [
  {
    icon: BatteryCharging,
    index: "01",
    title: "Mantenimiento de UPS / SAI",
    description:
      "Aseguramos la continuidad de tu energía crítica con protocolos de mantenimiento preventivo y correctivo.",
    points: [
      "Análisis de baterías y capacidad real",
      "Termografía de componentes de potencia",
      "Diagnóstico de módulos y bypass",
    ],
  },
  {
    icon: Cpu,
    index: "02",
    title: "Mantenimiento Industrial",
    description:
      "Cobertura integral de sistemas eléctricos e infraestructura de soporte para operaciones ininterrumpidas.",
    points: [
      "Sistemas eléctricos de media y baja tensión",
      "Equipos de climatización (HVAC)",
      "Detección y supresión de incendios",
    ],
  },
  {
    icon: Zap,
    index: "03",
    title: "Plantas Eléctricas",
    description:
      "Servicio especializado a generadores para garantizar respaldo de energía confiable ante cualquier evento.",
    points: [
      "Mantenimiento preventivo y correctivo",
      "Diagnóstico de motor y sistema de control",
      "Análisis termográfico de conexiones",
    ],
  },
  {
    icon: Wind,
    index: "04",
    title: "Aire Acondicionado de Precisión",
    description:
      "Climatización de precisión para ambientes críticos como centros de datos y cuartos de telecomunicaciones.",
    points: [
      "Termografía de gabinetes y compresores",
      "Ajuste de torque certificado",
      "Técnicos certificados en refrigeración",
    ],
  },
  {
    icon: Ruler,
    index: "05",
    title: "Estudios y Diseño",
    description:
      "Factibilidad e ingeniería de detalle para proyectos de infraestructura crítica desde cero.",
    points: [
      "Estudios de factibilidad para centros de datos",
      "Diseño eléctrico: protección, puesta a tierra y pararrayos",
      "Diseño de HVAC con software especializado",
    ],
  },
  {
    icon: Radar,
    index: "06",
    title: "Telecomunicaciones",
    description:
      "Soporte técnico especializado en infraestructura de telecomunicaciones de alta disponibilidad.",
    points: [
      "Infraestructura de sitios y torres",
      "Sistemas de energía para telecom",
      "Monitoreo y soporte continuo",
    ],
  },
];

export type Value = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const values: Value[] = [
  {
    icon: ShieldCheck,
    title: "Calidad Superior",
    description:
      "Cada intervención sigue protocolos rigurosos: la alta calidad no es una meta, es el punto de partida.",
  },
  {
    icon: Gauge,
    title: "Experiencia Comprobada",
    description:
      "Equipos técnicos capacitados y con trayectoria sobresaliente en infraestructura crítica y telecomunicaciones.",
  },
  {
    icon: Thermometer,
    title: "Innovación Continua",
    description:
      "Adoptamos tecnología y metodologías actuales para mejorar cada proyecto y cada experiencia de cliente.",
  },
  {
    icon: Flame,
    title: "Respuesta Crítica",
    description:
      "Implementación eficiente de recursos para que la operación de tu negocio nunca se detenga.",
  },
];

export const productCategories = [
  {
    title: "Energía Ininterrumpida",
    description: "UPS, baterías y sistemas de respaldo de potencia para cargas críticas.",
  },
  {
    title: "Generación Eléctrica",
    description: "Plantas eléctricas y sistemas de transferencia automática.",
  },
  {
    title: "Climatización de Precisión",
    description: "Equipos de aire acondicionado diseñados para ambientes de misión crítica.",
  },
  {
    title: "Protección Eléctrica",
    description: "Sistemas de puesta a tierra, pararrayos y protección contra transitorios.",
  },
];
