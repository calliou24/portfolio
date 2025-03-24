import { techStackList } from "@/constants/tech-stacks";
import { TechStackType } from "@/types/commonTypes";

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
            <img
              width={"70%"}
              height={"70%"}
              alt={tech.name}
              src={"/app-icons/" + tech.propertyName + ".png"}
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
    <div className="flex flex-col gap-10">
      <header className="flex flex-col items-center justify-center">
        <h3 className="text-6xl font-bold text-center bg-gradient-to-r from-purple-500  to-purple-800 w-fit bg-clip-text text-transparent">
          Tech Box
        </h3>
        <p className="text-neutral-700 mt-5 text-center">
          I'm proficient in a range of modern technologies that i use to build
          highly functional solutions. These are some of my main technologies.
        </p>
      </header>
      <div className="flex flex-col gap-4">
        <p className="font-semibold">Frontend</p>
        <TechStackList techStack={techStackList.frontend} />

        <p className="font-semibold mt-2">Backend</p>
        <TechStackList techStack={techStackList.backend} />

        <p className="font-semibold mt-2">DevOps</p>
        <TechStackList techStack={techStackList.devops} />
      </div>
    </div>
  );
}
