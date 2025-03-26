"use client";

import { services } from "@/constants/servicies";
import { Handshake } from "lucide-react";
import SectionTitle from "../ui/SectionTitle";

export default function ServicesSection() {
  return (
    <div id="services">
      <SectionTitle
        title="Services"
        subtitle="That I Offer"
        description="Here's a snapshot of the services I offer, tailored to help you achieve your goals."
        Icon={<Handshake className="size-20 text-neutral-200" />}
      />

      <ul className="mt-10 grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-9">
        {services.map((service, index) => (
          <li
            key={index}
            className="grid overflow-hidden border p-10 rounded-xl"
          >
            <h3 className="text-3xl md:text-3xl font-bold w-full text-center min-h-30 flex items-center justify-center ">
              {service.title}
            </h3>
            <p className="text-lg w-fit text-center self-end">
              {service.description}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
