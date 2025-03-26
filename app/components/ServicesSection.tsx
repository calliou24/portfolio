"use client";

import { services } from "@/constants/servicies";
import { Handshake } from "lucide-react";
import * as motion from "motion/react-client";
import SectionTitle from "../ui/SectionTitle";

export default function ServicesSection() {
  return (
    <div id="services">
      <header>
        <SectionTitle
          title="Services"
          subtitle="That I Offer"
          Icon={<Handshake className="size-20 text-neutral-200" />}
        />
        <p className="text-neutral-700 mt-5">
          Here's a snapshot of the services I offer, tailored to help you
          achieve your goals.
        </p>
      </header>

      <ul className="mt-10 flex flex-col gap-10">
        {services.map((service, index) => (
          <li key={index}>
            <motion.div className="flex flex-col gap-5 ">
              <h3 className="text-4xl font-bold">{service.title}</h3>
              <p className="">{service.description}</p>
              <div className="h-px w-full bg-neutral-400" />
            </motion.div>
          </li>
        ))}
      </ul>
    </div>
  );
}
