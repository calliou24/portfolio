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
import { titleBG, titleStyle } from "@/constants/styles";
import { ArrowUpRight, Code } from "lucide-react";

// motion

const ProejctCard = ({
  project,
  index,
}: {
  project: ProjectType;
  index: number;
}) => {
  return (
    <li
      id={"project-card-" + project.propertyName}
      // onClick={() => window.open(project.link, "_blank")}
      className="relative"
    >
      <SpotlightCard className="w-full rounded-xl overflow-hidden border border-neutral-100 shadow bg-stone-50">
        <header className="p-5 flex flex-col gap-5 bg-transparent mt-5">
          <h4 className="text-4xl font-bold w-fit">{project.title}</h4>
          <div className="text-md flex flex-col gap-5">
            <p>{project.description} </p>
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
  return (
    <div className="flex flex-col gap-10">
      <header className="flex flex-col items-center justify-center w-full">
        <h3 className={`${titleStyle} ${titleBG}`}>Recent Projects</h3>
        <p className="text-neutral-700 text-center mt-5">
          Check out some of my projects, created with love and dedication, each
          one reflecting the passion and soul I poured into every detail.
        </p>
      </header>
      <ul className="grid grid-cols-1 gap-10">
        {projects.map((project, index) => (
          <ProejctCard key={project.title} project={project} index={index} />
        ))}
      </ul>
    </div>
  );
}
