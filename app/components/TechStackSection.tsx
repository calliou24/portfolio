"use client";
import { techStackList } from "@/constants/tech-stacks";
import { TechStackType } from "@/types/commonTypes";
import { Code } from "lucide-react";
import Image from "next/image";
import SectionTitle from "../ui/SectionTitle";
import { Languages } from "@/constants/languages";
import { useLanguageStore } from "@/store/useLanguage";

const dictionary = {
  [Languages.EN]: {
    title: "Tech",
    subtitle: "Stack",
    description:
      "I'm proficient in a range of modern technologies that i use to build highly functional solutions. These are some of my main technologies.",
  },
  [Languages.ES]: {
    title: "Stack De",
    subtitle: "Tecnologías",
    description:
      "Tengo un profundo conocimiento en una variedad de tecnologías modernas que uso para construir soluciones altamente funcionales. Estas son algunas de mis tecnologías principales.",
  },
};

function TechStackList({ techStack }: { techStack: TechStackType[] }) {
  const { language } = useLanguageStore();
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2  md:grid-cols-3  gap-5">
      {techStack.map((tech) => (
        <li
          key={tech.propertyName}
          className="p-2 border border-neutral-50 bg-neutral-50 shadow flex items-center gap-3"
        >
          <div
            className={`aspect-square rounded ${tech.bgColor} w-15 h-15 grid place-items-center rounded-lg`}
          >
            <Image
              className="rounded"
              width={40}
              height={40}
              alt={tech.name}
              src={tech.image}
            />
          </div>
          <p className="flex flex-col gap-1 whitespace-nowrap overflow-hidden text-ellipsis">
            <span>{tech.name}</span>
            <span className="text-xs text-neutral-700">
              {tech.description[language]}
            </span>
          </p>
        </li>
      ))}
    </ul>
  );
}

export default function TechStackSection() {
  const { language } = useLanguageStore();
  return (
    <div className="flex flex-col gap-10" id="tech-stack">
      <SectionTitle
        title={dictionary[language].title}
        subtitle={dictionary[language].subtitle}
        description={dictionary[language].description}
        Icon={<Code className="size-20 text-neutral-200" />}
      />
      <div className="flex flex-col gap-10">
        <div className="relative flex items-center">
          <div className="bg-neutral-300 w-full h-px absolute" />
          <p className="bg-white relative p-0.5 px-2 text-neutral-700">
            Frontend
          </p>
        </div>
        <TechStackList techStack={techStackList.frontend} />

        <div className="relative flex items-center">
          <div className="bg-neutral-300 w-full h-px absolute" />
          <p className="bg-white relative p-0.5 px-2 text-neutral-700">
            Backend
          </p>
        </div>
        <TechStackList techStack={techStackList.backend} />

        <div className="relative flex items-center">
          <div className="bg-neutral-300 w-full h-px absolute" />
          <p className="bg-white relative p-0.5 px-2 text-neutral-700">
            DevOps
          </p>
        </div>
        <TechStackList techStack={techStackList.devops} />
      </div>
    </div>
  );
}
