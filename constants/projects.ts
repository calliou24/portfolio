import { ProjectType } from "@/types/commonTypes";
import { Languages } from "@/constants/languages";

export const projects: ProjectType[] = [
  {
    title: "Craftify",
    propertyName: "craftify",
    description: {
      [Languages.EN]:
        "Create stunning user interfaces with ease and intuitive platform empowers to build beautiful designs in minutes.",
      [Languages.ES]:
        "Crea interfaces de usuario impresionantes con facilidad y plataforma intuitiva que te permite construir diseños hermosos en minutos.",
    },
    date: {
      [Languages.EN]: "Apr 3, 2025",
      [Languages.ES]: "3 de abril, 2025",
    },
    images: [
      "/projects-screenshots/craftify/1.webp",
      "/projects-screenshots/craftify/2.webp",
      "/projects-screenshots/craftify/3.webp",
    ],
    link: "https://landing-page-builder-woad.vercel.app",
  },
  {
    title: "LinkShare",
    propertyName: "linkshare",
    description: {
      [Languages.EN]:
        "Share and organize your favorite links effortlessly with a streamlined platform that makes it easy to save, manage, and share links in one place.",
      [Languages.ES]:
        "Comparte y organiza tus enlaces favoritos de manera eficiente con una plataforma simplificada que hace que sea fácil guardar, gestionar y compartir enlaces en un solo lugar.",
    },
    date: {
      [Languages.EN]: "Apr 3, 2025",
      [Languages.ES]: "3 de abril, 2025",
    },
    images: [
      "/projects-screenshots/links/1.webp",
      "/projects-screenshots/links/2.webp",
      "/projects-screenshots/links/3.webp",
    ],
    link: "https://link-sharing-app-inky.vercel.app",
  },
  {
    title: "Dictionary",
    propertyName: "dictionary",
    description: {
      [Languages.EN]:
        "Break language barriers with an all-in-one dictionary and translator app that helps you quickly look up every word in real time.",
      [Languages.ES]:
        "Rompe barreras lingüísticas con un diccionario y traductor de una sola app que te ayuda a buscar rápidamente cada palabra en tiempo real.",
    },
    date: {
      [Languages.EN]: "Apr 3, 2025",
      [Languages.ES]: "3 de abril, 2025",
    },
    images: [
      "/projects-screenshots/dictionary/1.webp",
      "/projects-screenshots/dictionary/2.webp",
      "/projects-screenshots/dictionary/3.webp",
    ],
    link: "https://dictionary-sepia-theta.vercel.app",
  },
];
