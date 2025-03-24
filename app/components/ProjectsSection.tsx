"use client";
import { projects } from "@/constants/projects";
import SpotlightCard from "../ui/SpotlightCard";
import { ProjectType } from "@/types/commonTypes";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { titleBG, titleStyle } from "@/constants/styles";
import Image from "next/image";

const ProejctCard = ({
  project,
  index,
}: {
  project: ProjectType;
  index: number;
}) => {
  return (
    <li>
      <SpotlightCard className="w-full h-full rounded-xl overflow-hidden border border-neutral-50 shadow">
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
            {Array.from({ length: 3 }).map((_, index) => (
              <CarouselItem key={index}>
                <Image
                  src={
                    "/projects-screenshots/" +
                    project.propertyName +
                    "/" +
                    (index + 1) +
                    ".png"
                  }
                  width={1917}
                  height={991}
                  className="border-0 aspect-6/3 object-cover rounded-tr-xl rounded-tl-xl"
                  alt={project.title}
                />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
        <footer className="p-5 flex flex-col gap-5 relative">
          <h4 className="text-2xl font-bold">{project.title}</h4>
          <div className="text-md flex justify-between gap-5 text-neutral-600">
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
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((project, index) => (
          <ProejctCard key={project.title} project={project} index={index} />
        ))}
      </ul>
    </div>
  );
}
