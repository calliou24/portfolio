"use client";

import { experience } from "@/constants/experience";
import { Briefcase, Dot } from "lucide-react";
import SectionTitle from "../ui/SectionTitle";
import { Languages } from "@/constants/languages";
import { useLanguageStore } from "@/store/useLanguage";

const dictionary = {
  [Languages.EN]: {
    title: "Explore",
    subtitle: "My Journey",
    description:
      "Explore my journey through different experiences that have shaped my skills, mindset, and passion for creating meaningful solutions.",
  },
  [Languages.ES]: {
    title: "Línea",
    subtitle: "De Tiempo",
    description:
      "Explora mi viaje a través de diferentes experiencias que han formado mis habilidades, mindset y pasión por crear soluciones significativas.",
  },
};

export default function ExperienceSection() {
  const { language } = useLanguageStore();
  return (
    <div id="experience">
      <SectionTitle
        title={dictionary[language].title}
        subtitle={dictionary[language].subtitle}
        description={dictionary[language].description}
        Icon={<Briefcase className="size-20 text-neutral-200" />}
      />

      <ul
        className="mt-10 ml-10 h-fit relative flex flex-col gap-10"
        style={{ width: "calc(100% - 40px)" }}
      >
        <div className="absolute w-px h-full left-[-20px] rounded-full bg-neutral-200 mt-2" />
        {experience.map((exp, index) => (
          <li key={index}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 relative">
                <Dot className={`size-15 absolute left-[-50px] ${exp.active ? 'text-emerald-400' : 'text-neutral-200'}`} />
                <p className="text-lg font-semibold">{exp.title[language]}</p>
              </div>
            </div>
            <div className="flex items-center justify-between gap-2">
              {exp.link ? (
                <a
                  href={exp.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg font-semibold underline text-blue-500"
                >
                  {exp.company}
                </a>
              ) : (
                <div />
              )}
              <p className="">{exp.date[language]}</p>
            </div>
            <ol className="list-disc mt-6 ml-4 grid gap-5">
              {exp.bulletList.map((bullet, index) => (
                <li
                  key={index}
                  dangerouslySetInnerHTML={{ __html: bullet[language] }}
                ></li>
              ))}
            </ol>
          </li>
        ))}
      </ul>
    </div>
  );
}
