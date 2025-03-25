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

const ProejctCard = ({
  project,
  index,
}: {
  project: ProjectType;
  index: number;
}) => {
  return (
    <li onClick={() => window.open(project.link, "_blank")}>
      <SpotlightCard className="w-full rounded-xl overflow-hidden border border-neutral-100 shadow">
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
        <footer className="p-5 flex flex-col gap-5 relative">
          <h4 className="text-4xl font-bold">{project.title}</h4>
          <div className="text-md flex justify-between gap-5">
            <p className="">{project.description}</p>
            <span className="whitespace-nowrap ">{project.date}</span>
          </div>
        </footer>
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
      <ul className="grid grid-cols-1 gap-4">
        {projects.map((project, index) => (
          <ProejctCard key={project.title} project={project} index={index} />
        ))}
      </ul>
    </div>
  );
}
