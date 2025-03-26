"use client";

import { services } from "@/constants/servicies";
import { Handshake } from "lucide-react";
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

      <ul className="mt-10 grid grid-cols-1 gap-10">
        {services.map((service, index) => (
          <li
            key={index}
            className="flex flex-col gap-5 overflow-hidden border-0 border-b border-neutral-400 py-10"
          >
            <h3 className="text-3xl md:text-5xl font-bold w-fit">
              {service.title}
            </h3>
            <p className="text-lg w-fit">{service.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
