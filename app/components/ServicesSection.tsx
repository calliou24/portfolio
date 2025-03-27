"use client";

// constants
import { services } from "@/constants/servicies";

// icons
import { Handshake } from "lucide-react";

// components
import SectionTitle from "../ui/SectionTitle";

// framer-motion
import { motion } from "framer-motion";
import SpotlightCard from "../ui/SpotlightCard";

const imageMotion = {
  default: { rotate: 0 },

  hover: {
    y: -10,
    transition: {
      duration: 0.2,
      type: "tween",
      ease: "easeOut",
    },
  },
};

const textMotion = {
  default: { boxShadow: "none" },
  hover: { boxShadow: "0px 0px 0px 5px rgba(0, 0, 0, 0.1)", y: 30 },
};

export default function ServicesSection() {
  return (
    <div id="services">
      <SectionTitle
        title="Services"
        subtitle="That I Offer"
        description="Here's a snapshot of the services I offer, tailored to help you achieve your goals."
        Icon={<Handshake className="size-20 text-neutral-200" />}
      />

      <ul className="mt-10 grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-9">
        {services.map((service, index) => (
          <motion.li
            key={index}
            className="grid rounded-xl relative "
            initial="default"
            whileHover="hover"
          >
            <motion.img
              src={service.image}
              className="object-scale-down w-full rounded-tl-xl rounded-tr-xl aspect-5/2"
              alt={service.title}
              variants={imageMotion}
            />
            <motion.div
              variants={textMotion}
              className="flex flex-col gap-5 z-100 bg-white border  p-5 rounded-xl relative -top-10 h-50"
            >
              <h3 className="text-3xl md:text-3xl font-bold w-full text-center">
                {service.title}
              </h3>
              <p className=" text-lg w-fit text-center self-end">
                {service.description}
              </p>
            </motion.div>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
