import { Languages } from "./languages";
import { ExperienceType } from "@/types/commonTypes";

export const experience: ExperienceType[] = [
  {
    title: {
      [Languages.EN]: "FrontEnd Developer",
      [Languages.ES]: "Desarrollador FrontEnd",
    },
    company: "KOSMOS",
    date: {
      [Languages.EN]: "2022 - Present",
      [Languages.ES]: "2022 - Presente",
    },
    bulletList: [
      {
        [Languages.EN]:
          "3 years of experience developing web applications with Frontend Technologies, working on complex projects and optimizing user and developer experience.",
        [Languages.ES]:
          "3 años de experiencia desarrollando aplicaciones web con tecnologías Frontend, trabajando en proyectos complejos y optimizando la experiencia del usuario y el desarrollador.",
      },
      {
        [Languages.EN]:
          "Collaborated closely with <b>design</b> and <b>backend</b> teams to integrate key features and maintain robust, scalable applications.",
        [Languages.ES]:
          "Colaboré estrechamente con los equipos de <b>diseño</b> y <b>backend</b> para integrar características clave y mantener aplicaciones robustas y escalables.",
      },
      {
        [Languages.EN]:
          "Implemented unit and <b>integration testing</b> with <b>Jest</b> and <b>Selenium</b> to ensure code quality.",
        [Languages.ES]:
          "Implementé pruebas unitarias y de integración con <b>Jest</b> y <b>Selenium</b> para garantizar la calidad del código.",
      },
      {
        [Languages.EN]:
          "Participated in the <b>continuous deployment</b> and <b>maintenance</b> process, providing ongoing support and continuous improvements.",
        [Languages.ES]:
          "Participé en el <b>despliegue continuo</b> y el <b>mantenimiento</b>, proporcionando soporte continuo y mejoras constantes.",
      },
    ],
    link: "https://kosmos.la/",
  },
  {
    title: {
      [Languages.EN]: "Self-Taught Learning and Hands-On Approach",
      [Languages.ES]: "Aprendizaje autodidacta y enfoque práctico",
    },
    company: "",
    date: {
      [Languages.EN]: "2020 - Present",
      [Languages.ES]: "2020 - Presente",
    },
    bulletList: [
      {
        [Languages.EN]:
          "Primarily self-taught through <b>reading</b> and <b>content from industry professionals</b>.",
        [Languages.ES]:
          "Principalmente autodidacta a través de <b>lectura</b> y <b>contenidos de profesionales de la industria</b>.",
      },
      {
        [Languages.EN]:
          "Gained practical experience by applying knowledge to personal and professional projects.",
        [Languages.ES]:
          "Gané experiencia práctica aplicando el conocimiento a proyectos personales y profesionales.",
      },
      {
        [Languages.EN]:
          "Focused on <b>best practices</b>, <b>application optimization</b>, and independently developing <b>effective solutions</b>.",
        [Languages.ES]:
          "Enfoqué en las <b>mejores prácticas</b>, la <b>optimización de aplicaciones</b> y el desarrollo independiente de <b>soluciones efectivas</b>.",
      },
    ],
  },
];
