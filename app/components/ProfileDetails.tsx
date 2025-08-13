"use client";
import { Languages } from "@/constants/languages";
import { titleBG, titleStyle } from "@/constants/styles";
import { useLanguageStore } from "@/store/useLanguage";
import { Dot } from "lucide-react";
import * as motion from "motion/react-client";

const dictionary = {
  [Languages.EN]: {
    description:
      "I'm Alexis Reyes. A passionate Software Developer that turn ideas into reality through code. I create functional, impactful, and user-friendly applications that inspire and innovate.",
    titlePrefix: "Building",
    title: "Quality Software Solutions",
    greeting: "Hi",
    availableForWork: "Available for Work",
    downloadButton: "Download CV",
  },
  [Languages.ES]: {
    description:
      "Soy Alexis Reyes. Un desarrollador de software apasionado que transforma ideas en realidad a través del código. Creo aplicaciones funcionales, impactantes y de usuario que inspiran e innovan.",
    titlePrefix: "Creando",
    title: "Software de Calidad",
    greeting: "Hola",
    availableForWork: "Disponible para Trabajo",
    downloadButton: "Descargar CV",
  },
};

export default function ProfileDetails() {
  const { language } = useLanguageStore();

  const handleDownloadResume = () => {
    if (language === Languages.ES) {
      window.open("/cvs/resume-es.pdf", "_blank");
    } else {
      window.open("/cvs/resume-en.pdf", "_blank");
    }
  };

  return (
    <div
      id="home"
      className="flex flex-col items-center justify-center h-full "
    >
      <header>
        <h1 className={`${titleStyle} text-center`}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, 1],
              y: [-50, 0],
              transition: {
                duration: 0.5,
              },
            }}
            className={`${titleBG} inline-block`}
          >
            <span className="text-black">
              {dictionary[language].titlePrefix}
            </span>{" "}
            {dictionary[language].title}
          </motion.div>
        </h1>
        <p className="sr-only">Full Stack Developer portfolio of Alexis Reyes: services, projects, experience, and contact.</p>
      </header>
      <div className="flex items-center justify-center gap-2">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1] }}
          className="text-lg mt-5 text-center"
        >
          {dictionary[language].greeting}
          <motion.div
            className="inline-block cursor-default"
            whileHover={{ rotate: 30, scale: 2 }}
          >
            👋
          </motion.div>
          , {dictionary[language].description}
        </motion.div>
      </div>
      <p className="mt-5 flex items-center gap-2">
        <span className="font-semibold flex items-center relative">
          <Dot className="size-15 text-emerald-400 absolute left-[-40px]" />
          {dictionary[language].availableForWork}
        </span>

        <button
          onClick={handleDownloadResume}
          className="font-semibold flex items-center gap-2 bg-gradient bg-gradient-to-r from-blue-500  to-blue-800 bg-clip-text text-transparent transition-all hover:scale-105 "
        >
          {dictionary[language].downloadButton}
        </button>
      </p>
    </div>
  );
}
