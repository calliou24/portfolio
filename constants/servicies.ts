import { ServiceType } from "@/types/commonTypes";
import { Languages } from "./languages";

export const services: ServiceType[] = [
  {
    title: {
      [Languages.EN]: "Web Development",
      [Languages.ES]: "Desarrollo Web",
    },
    description: {
      [Languages.EN]:
        "Building fast, scalable, and user-friendly full-stack web apps.",
      [Languages.ES]:
        "Desarrollo de aplicaciones web rápidas, escalables y de usuario amigable.",
    },
    image: "/services/webapp.webp",
    bulletPoints: [
      {
        [Languages.EN]: "Mobile-friendly designs.",
        [Languages.ES]: "Diseño amigable para dispositivos móviles.",
      },
      {
        [Languages.EN]: "Optimized for performance.",
        [Languages.ES]: "Optimizado para el rendimiento.",
      },
      {
        [Languages.EN]: "Custom features for your business.",
        [Languages.ES]: "Características personalizadas para tu negocio.",
      },
      {
        [Languages.EN]: "SEO best practices.",
        [Languages.ES]: "Prácticas de SEO.",
      },
    ],
  },
  {
    title: {
      [Languages.EN]: "Backend APIs",
      [Languages.ES]: "APIs de Backend",
    },
    description: {
      [Languages.EN]:
        "Creating secure, scalable APIs for seamless system communication.",
      [Languages.ES]:
        "Creación de APIs seguras, escalables y de comunicación sin problemas.",
    },
    image: "/services/backend.webp",
    bulletPoints: [
      {
        [Languages.EN]: "Scalable API development.",
        [Languages.ES]: "Desarrollo de API escalable.",
      },
      {
        [Languages.EN]: "Third-party integrations.",
        [Languages.ES]: "Integraciones con terceros.",
      },
      {
        [Languages.EN]: "Efficient database handling.",
        [Languages.ES]: "Gestión eficiente de bases de datos.",
      },
      {
        [Languages.EN]: "Clear documentation.",
        [Languages.ES]: "Documentación clara.",
      },
    ],
  },
  {
    title: {
      [Languages.EN]: "UI/UX Design",
      [Languages.ES]: "Diseño de Interfaz",
    },
    description: {
      [Languages.EN]:
        "Designing intuitive, aesthetically pleasing, and user-friendly interfaces.",
      [Languages.ES]: "Diseño intuitivo, agradable y de usuario amigable.",
    },
    image: "/services/ui.webp",
    bulletPoints: [
      {
        [Languages.EN]: "User-centered design.",
        [Languages.ES]: "Diseño centrado en el usuario.",
      },
      {
        [Languages.EN]: "Brand consistency.",
        [Languages.ES]: "Consistencia de marca.",
      },
      {
        [Languages.EN]: "Engaging components.",
        [Languages.ES]: "Componentes atractivos.",
      },
      {
        [Languages.EN]: "Prototyping and testing.",
        [Languages.ES]: "Prototipado y pruebas.",
      },
    ],
  },
  {
    title: {
      [Languages.EN]: "Code Base Maintenance",
      [Languages.ES]: "Mantenimiento de Codigo",
    },
    description: {
      [Languages.EN]: "Keeping your codebase clean, efficient, and up-to-date.",
      [Languages.ES]:
        "Mantener tu base de código limpio, eficiente y actualizado.",
    },
    image: "/services/codebase.webp",
    bulletPoints: [
      {
        [Languages.EN]: "Refactoring for clarity.",
        [Languages.ES]: "Refactorización para claridad.",
      },
      {
        [Languages.EN]: "Updates & Migration.",
        [Languages.ES]: "Actualizaciones y migración.",
      },
      {
        [Languages.EN]: "Bug fixes and optimizations.",
        [Languages.ES]: "Correcciones de errores y optimizaciones.",
      },
      {
        [Languages.EN]: "Code reviews and improvements.",
        [Languages.ES]: "Revisión de código y mejoras.",
      },
    ],
  },
];
