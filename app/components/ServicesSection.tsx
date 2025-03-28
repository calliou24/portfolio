"use client";
import { useMemo } from "react";

// constants
import { services } from "@/constants/servicies";

// icons
import { Handshake } from "lucide-react";

// components
import SectionTitle from "../ui/SectionTitle";

// framer-motion
import { motion } from "framer-motion";

//hooks
import { useMediaQuery } from "@/hooks/useMediaQuery";

//types
import { ServiceType } from "@/types/commonTypes";
import { Languages } from "@/constants/languages";
import { useLanguageStore } from "@/store/useLanguage";

const imageMotion = {
  default: {},
  hover: {
    filter: "blur(10px)",
  },
};

const textMotion = (isMd: boolean) => {
  if (isMd) {
    return {
      default: { boxShadow: "none" },
      hover: {
        boxShadow: "0px 0px 0px 5px rgba(0, 0, 0, 0.1)",
        backgroundColor: "rgb(255, 255, 255, 0.9)",
      },
    };
  }
  return {
    default: { boxShadow: "none" },
    hover: {
      boxShadow: "0px 0px 0px 5px rgba(0, 0, 0, 0.1)",
      y: -30,
      backgroundColor: "rgb(255, 255, 255, 0.5)",
    },
  };
};

const colorsPerIndex = [
  "bg-indigo-500",
  "bg-violet-500",
  "bg-green-500",
  "bg-cyan-500",
];

const bulletMotion = {
  default: { opacity: 0, height: 0 },
  hover: { opacity: 1, height: "auto" },
};

const dictionary = {
  [Languages.EN]: {
    title: "Services",
    subtitle: "That I Offer",
    description:
      "Here's a snapshot of the services I offer, tailored to help you achieve your goals.",
  },
  [Languages.ES]: {
    title: "Servicios",
    subtitle: "Que Ofrezco",
    description:
      "A continuación, te presento un resumen de los servicios que ofrezco, adaptados para ayudarte a lograr tus objetivos.",
  },
};

const HoverList = ({ service }: { service: ServiceType }) => {
  const { language } = useLanguageStore();
  return (
    <motion.ul
      variants={bulletMotion}
      className="grid grid-cols-1 md:grid-cols-1 place-items-center gap-2 absolute left-0 -top-45 w-full h-full"
    >
      {service.bulletPoints.map((bullet, index) => (
        <li
          className={`text-center text-md p-2 font-semibold rounded text-white ${colorsPerIndex[index]} rotate-2 w-fit`}
          key={bullet[language]}
          dangerouslySetInnerHTML={{ __html: bullet[language] }}
        ></li>
      ))}
    </motion.ul>
  );
};

const InviewList = ({ service }: { service: ServiceType }) => {
  const { language } = useLanguageStore();
  return (
    <motion.ul
      variants={bulletMotion}
      className="gap-2 absolute left-0  w-full h-full -top-45 flex flex-col items-center justify-center"
      initial="default"
      whileInView="hover"
      viewport={{ amount: 0.2, once: true }}
    >
      {service.bulletPoints.map((bullet, index) => (
        <li
          className={`text-center text-md p-2 font-semibold rounded text-white ${colorsPerIndex[index]} rotate-2 w-fit`}
          key={bullet[language]}
          dangerouslySetInnerHTML={{ __html: bullet[language] }}
        ></li>
      ))}
    </motion.ul>
  );
};

export default function ServicesSection() {
  const isMd = useMediaQuery("(width <= 64rem)");
  const { language } = useLanguageStore();
  const textResponsiveVariants = useMemo(() => textMotion(isMd), [isMd]);
  return (
    <div id="services">
      <SectionTitle
        title={dictionary[language].title}
        subtitle={dictionary[language].subtitle}
        description={dictionary[language].description}
        Icon={<Handshake className="size-20 text-neutral-200" />}
      />

      <ul className="mt-15 grid grid-cols-1 lg:grid-cols-1 gap-15 md:gap-10">
        {services.map((service, index) => (
          <motion.li
            key={index}
            className="grid rounded-xl relative "
            initial="default"
            whileHover="hover"
            {...(isMd && { whileInView: "hover", viewport: { amount: 1 } })}
          >
            <motion.img
              src={service.image}
              className="object-scale-down w-full rounded-tl-xl rounded-tr-xl aspect-5/2"
              alt={service.title[language]}
              variants={imageMotion}
            />
            <motion.div
              variants={textResponsiveVariants}
              className="flex flex-col items-center gap-5 z-100 bg-white border  p-5 rounded-xl relative -top-10 min-h-40"
            >
              <h3 className="text-3xl md:text-4xl font-bold w-full text-center">
                {service.title[language]}
              </h3>
              <p className="  md:text-lg w-fit text-center">
                {service.description[language]}
              </p>
              {isMd ? (
                <InviewList service={service} />
              ) : (
                <HoverList service={service} />
              )}
            </motion.div>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
