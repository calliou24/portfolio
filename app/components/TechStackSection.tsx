import { titleBG, titleStyle } from "@/constants/styles";
import { techStackList } from "@/constants/tech-stacks";
import { TechStackType } from "@/types/commonTypes";
import { Code } from "lucide-react";
import Image from "next/image";
import SectionTitle from "../ui/SectionTitle";

function TechStackList({ techStack }: { techStack: TechStackType[] }) {
  return (
    <ul className="grid grid-cols-2 md:grid-cols-3 gap-5">
      {techStack.map((tech) => (
        <li
          key={tech.propertyName}
          className="p-2 border border-neutral-50 bg-neutral-50 shadow flex flex-col items-center gap-1"
        >
          <div
            className={`aspect-square rounded ${tech.bgColor} w-10 h-10 grid place-items-center rounded-lg`}
          >
            <Image
              className="rounded"
              width={30}
              height={30}
              alt={tech.name}
              src={tech.image}
            />
          </div>
          <p className="flex flex-col gap-1 text-center">
            <span>{tech.name}</span>
            <span className=" whitespace-nowrap overflow-hidden text-ellipsis text-xs text-neutral-700">
              {tech.description}
            </span>
          </p>
        </li>
      ))}
    </ul>
  );
}

export default function TechStackSection() {
  return (
    <div className="flex flex-col gap-10" id="tech-stack">
      <header className="flex flex-col w-full">
        <div className="flex items-center justify-between gap-2">
          <SectionTitle
            title="Tech"
            subtitle="Knowledge"
            Icon={<Code className="size-20 text-neutral-200" />}
          />
        </div>
        <p className="text-neutral-700 mt-5">
          I'm proficient in a range of modern technologies that i use to build
          highly functional solutions. These are some of my main technologies.
        </p>
      </header>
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
