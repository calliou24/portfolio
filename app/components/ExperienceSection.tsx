import { experience } from "@/constants/experience";
import { Briefcase, Dot } from "lucide-react";
import SectionTitle from "../ui/SectionTitle";

export default function ExperienceSection() {
  return (
    <div id="experience">
      <header>
        <SectionTitle
          title="Explore"
          subtitle="My Journey"
          Icon={<Briefcase className="size-20 text-neutral-200" />}
        />
        <p className="text-neutral-700 mt-5">
          Explore my journey through different experiences that have shaped my
          skills, mindset, and passion for creating meaningful solutions.
        </p>
      </header>

      <ul
        className="mt-10 ml-10 h-fit relative flex flex-col gap-10"
        style={{ width: "calc(100% - 40px)" }}
      >
        <div className="absolute w-px h-full left-[-20px] rounded-full bg-neutral-200 mt-2" />
        {experience.map((exp, index) => (
          <li key={index}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 relative">
                <Dot className="size-15 text-emerald-400 absolute left-[-50px]" />
                <p className="text-lg font-semibold">{exp.title}</p>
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
              <p className="">{exp.date}</p>
            </div>
            <ol className="list-disc mt-6 ml-4 grid gap-5">
              {exp.bulletList.map((bullet, index) => (
                <li
                  key={index}
                  dangerouslySetInnerHTML={{ __html: bullet }}
                ></li>
              ))}
            </ol>
          </li>
        ))}
      </ul>
    </div>
  );
}
