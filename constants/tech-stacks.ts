import { TechStackType } from "@/types/commonTypes";
import { Languages } from "./languages";

export const techStackList: Record<string, TechStackType[]> = {
  frontend: [
    {
      name: "TypeScript",
      propertyName: "typescript",
      description: {
        [Languages.EN]: "Static types features",
        [Languages.ES]: "Características de tipos estáticos",
      },
      bgColor: "bg-[#3178C6]/5",
      image: "/app-icons/typescript.webp",
    },
    {
      name: "JavaScript",
      propertyName: "javascript",
      description: {
        [Languages.EN]: "Dynamic types features",
        [Languages.ES]: "Características de tipos dinámicos",
      },
      bgColor: "bg-[#f0dc4e]/5",
      image: "/app-icons/javascript.webp",
    },
    {
      name: "React",
      propertyName: "react",
      description: {
        [Languages.EN]: "JavaScript library",
        [Languages.ES]: "Librería de JavaScript",
      },
      bgColor: "bg-[#61DAFB]/5",
      image: "/app-icons/react.webp",
    },
    {
      name: "Next.js",
      propertyName: "nextjs",
      description: {
        [Languages.EN]: "React framework",
        [Languages.ES]: "Framework de React",
      },
      bgColor: "bg-neutral-500/5",
      image: "/app-icons/nextjs.webp",
    },
    {
      name: "AngularJS",
      propertyName: "angularjs",
      description: {
        [Languages.EN]: "Javascript framkework",
        [Languages.ES]: "Javascript framkework",
      },
      bgColor: "bg-[#B52E31]/5",
      image: "/app-icons/angularjs.webp",
    },
    {
      name: "Tailwind",
      propertyName: "tailwind",
      description: {
        [Languages.EN]: "CSS framework",
        [Languages.ES]: "Framework de CSS",
      },
      bgColor: "bg-[#3178C6]/5",
      image: "/app-icons/tailwind.webp",
    },


  ],
  backend: [
    {
      name: "Python",
      propertyName: "python",
      description: {
        [Languages.EN]: "Programming language",
        [Languages.ES]: "Lenguaje de programación",
      },
      bgColor: "bg-[#fccc3a]/5",
      image: "/app-icons/python.webp",
    },
    {
      name: "Golang",
      propertyName: "golang",
      description: {
        [Languages.EN]: "Programming language",
        [Languages.ES]: "Lenguaje de programación",
      },
      bgColor: "bg-[#00aed9]/5",
      image: "/app-icons/golang.webp",
    },
  ],
  devops: [
    {
      name: "Docker",
      propertyName: "docker",
      description: {
        [Languages.EN]: "Containerization platform",
        [Languages.ES]: "Plataforma de contenedorización",
      },
      bgColor: "bg-[#1d63ed]/5",
      image: "/app-icons/docker.webp",
    },
    {
      name: "Git",
      propertyName: "git",
      description: {
        [Languages.EN]: "Version control system",
        [Languages.ES]: "Sistema de control de versiones",
      },
      bgColor: "bg-[#f05033]/5",
      image: "/app-icons/git.webp",
    },
    {
      name: "Linux",
      propertyName: "linux",
      description: {
        [Languages.EN]: "Operating system",
        [Languages.ES]: "Sistema operativo",
      },
      bgColor: "bg-[#f6d330]/5",
      image: "/app-icons/linux.webp",
    },
  ],
};
