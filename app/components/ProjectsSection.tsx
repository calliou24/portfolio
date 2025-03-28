"use client";

// constants
import { projects } from "@/constants/projects";

// components
import Image from "next/image";
import SpotlightCard from "../ui/SpotlightCard";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

// types
import { ProjectType } from "@/types/commonTypes";

// styles
import { ArrowUpRight, Monitor } from "lucide-react";
import SectionTitle from "../ui/SectionTitle";
import { Languages } from "@/constants/languages";
import { useLanguageStore } from "@/store/useLanguage";

// motion

const dictionary = {
  [Languages.EN]: {
    title: "Projects",
    subtitle: "That I’ve Built",
    description:
      "Here's a snapshot of the projects I've created, showcasing my skills and passion for building impactful solutions.",
  },
  [Languages.ES]: {
    title: "Proyectos",
    subtitle: "Que He Construido",
    description:
      "A continuación, te presento un resumen de los proyectos que he creado, exhibiendo mis habilidades y pasión por construir soluciones impactantes.",
  },
};

const ProejctCard = ({
  project,
  index,
}: {
  project: ProjectType;
  index: number;
}) => {
  const { language } = useLanguageStore();
  return (
    <li id={"project-card-" + project.propertyName} className="relative">
      <SpotlightCard className="w-full rounded-xl overflow-hidden border border-neutral-100 shadow bg-stone-50">
        <header className="p-5 flex flex-col gap-5 bg-transparent mt-5">
          <h4 className="text-4xl font-bold w-fit">{project.title}</h4>
          <div className="text-md flex flex-col gap-5">
            <p>{project.description[language]} </p>
            <div className="flex gap-5">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 flex items-center gap-1 font-semibold"
              >
                Visit {project.title} <ArrowUpRight />
              </a>
              {/* <a
                // href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 flex items-center gap-1 font-semibold"
              >
                View Source Code
                <ArrowUpRight />
              </a> */}
            </div>
          </div>
        </header>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          plugins={[
            Autoplay({
              delay: 3000 + index * 100,
            }),
          ]}
        >
          <CarouselContent>
            {project.images.map((image, index) => (
              <CarouselItem key={index}>
                <Image
                  src={image}
                  width={1917}
                  height={991}
                  className="border-0 aspect-6/3 object-cover"
                  alt={project.title}
                />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </SpotlightCard>
    </li>
  );
};

export default function ProjectsSection() {
  const { language } = useLanguageStore();
  return (
    <div id="projects" className="flex flex-col gap-10">
      <SectionTitle
        title={dictionary[language].title}
        subtitle={dictionary[language].subtitle}
        description={dictionary[language].description}
        Icon={<Monitor className="size-20 text-neutral-200" />}
      />

      <ul className="grid grid-cols-1 gap-10">
        {projects.map((project, index) => (
          <ProejctCard
            key={project.propertyName}
            project={project}
            index={index}
          />
        ))}
      </ul>
    </div>
  );
}
