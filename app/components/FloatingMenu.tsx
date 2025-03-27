"use client";

import { Button } from "@/components/ui/button";
import { Briefcase, Handshake, Mail, Monitor } from "lucide-react";
import Image from "next/image";

const sections = [
  {
    name: "Services",
    href: "services",
    icon: <Handshake strokeWidth={2.5} />,
  },
  {
    name: "Experience",
    href: "experience",
    icon: <Briefcase strokeWidth={2.5} />,
  },
  {
    name: "Projects",
    href: "projects",
    icon: <Monitor strokeWidth={2.5} />,
  },
  {
    name: "Contact",
    href: "contact",
    icon: <Mail strokeWidth={2.5} />,
  },
];

export default function FloatingMenu() {
  return (
    <div className="fixed bottom-5 left-0 w-full bg-transparent flex justify-center items-center z-1000">
      <nav className="w-fit h-full shadow-md border border-neutral-100 p-3 bg-white rounded-full flex items-center gap-3 relative">
        <Image
          src="/profile-picture.jpg"
          alt="Profile"
          width={38}
          height={38}
          className="rounded-full border-2 border-emerald-500"
          onClick={() => {
            const element = document.getElementById("home");
            if (element) {
              element.scrollIntoView({ behavior: "smooth" });
            }
          }}
        />
        {sections.map((section) => (
          <Button
            variant={"outline"}
            onClick={() => {
              const element = document.getElementById(section.href);
              if (element) {
                element.scrollIntoView({ behavior: "smooth" });
              }
            }}
            key={section.name}
            className="relative flex items-center justify-center gap-2 z-10 w-10 h-10 rounded-full text-neutral-600"
            style={{
              boxShadow:
                "rgba(0, 0, 0, 0.06) 0px 0.362176px 0.507046px -0.75px inset, rgba(0, 0, 0, 0.118) 0px 3px 4.2px -1.5px inset",
            }}
          >
            {/* {section.name} */}
            {section.icon}
          </Button>
        ))}
      </nav>
    </div>
  );
}
