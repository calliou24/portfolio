"use client";

// constants
import { services } from "@/constants/servicies";

// icons
import { Handshake } from "lucide-react";

// components
import SectionTitle from "../ui/SectionTitle";

// framer-motion
import { motion } from "framer-motion";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { ServiceType } from "@/types/commonTypes";

const imageMotion = {
  default: { rotate: 0 },

  hover: {
    // y: -10,
    transition: {
      duration: 0.2,
      type: "tween",
      ease: "easeOut",
    },
    filter: "blur(10px)",
  },
};

const textMotion = {
  default: { boxShadow: "none" },
  hover: {
    boxShadow: "0px 0px 0px 5px rgba(0, 0, 0, 0.1)",
    y: -30,
    backgroundColor: "rgb(255, 255, 255, 0.9)",
  },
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

const buttonMotion = {
  default: { display: "none", height: 0 },
  hover: { display: "block", height: "auto" },
};

const HoverList = ({ service }: { service: ServiceType }) => {
  return (
    <motion.ul
      variants={bulletMotion}
      className="grid grid-cols-1 md:grid-cols-1 place-items-center gap-2 absolute left-0 -top-45 w-full h-full"
    >
      {service.bulletPoints.map((bullet, index) => (
        <li
          className={`text-center text-md p-2 font-semibold rounded text-white ${colorsPerIndex[index]} rotate-2 w-fit`}
          key={bullet}
          dangerouslySetInnerHTML={{ __html: bullet }}
        ></li>
      ))}
    </motion.ul>
  );
};

const InviewList = ({ service }: { service: ServiceType }) => {
  return (
    <motion.ul
      variants={bulletMotion}
      className="gap-2 absolute left-0  w-full h-full -top-45 flex flex-col items-center justify-center"
      initial="default"
      whileInView="hover"
      viewport={{ amount: 1 }}
    >
      {service.bulletPoints.map((bullet, index) => (
        <li
          className={`text-center text-md p-2 font-semibold rounded text-white ${colorsPerIndex[index]} rotate-2 w-fit`}
          key={bullet}
          dangerouslySetInnerHTML={{ __html: bullet }}
        ></li>
      ))}
    </motion.ul>
  );
};

export default function ServicesSection() {
  const isMd = useMediaQuery("(width <= 64rem)");
  return (
    <div id="services">
      <SectionTitle
        title="Services"
        subtitle="That I Offer"
        description="Here's a snapshot of the services I offer, tailored to help you achieve your goals."
        Icon={<Handshake className="size-20 text-neutral-200" />}
      />

      <ul className="mt-15 grid grid-cols-1 lg:grid-cols-2 gap-15 md:gap-10">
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
              alt={service.title}
              variants={imageMotion}
            />
            <motion.div
              variants={textMotion}
              className="flex flex-col items-center gap-5 z-100 bg-white border  p-5 rounded-xl relative -top-10 min-h-40"
            >
              <h3 className="text-3xl md:text-3xl font-bold w-full text-center">
                {service.title}
              </h3>
              <p className="  md:text-lg w-fit text-center">
                {service.description}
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
