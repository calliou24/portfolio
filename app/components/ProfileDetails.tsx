import { Dot } from "lucide-react";

export default function ProfileDetails() {
  return (
    <div className="flex flex-col items-center justify-center h-full ">
      <header>
        <h1 className="text-4xl md:text-7xl font-bold text-center w-fit">
          Crafting{" "}
          <span className="bg-gradient-to-r from-blue-500  to-purple-500 bg-clip-text text-transparent">
            Quality Software Solutions
          </span>
        </h1>
      </header>
      <p className="text-neutral-700 mt-5 text-center">
        Hi, 👋 I'm Alexis Ortega. A passionate Software Developer turning ideas
        into reality through code. I create functional, impactful, and
        user-friendly applications that inspire and innovate.
      </p>
      <p className="mt-5 flex items-center gap-2">
        <span className="font-semibold flex items-center relative">
          <Dot className="size-15 text-emerald-400 absolute left-[-40px]" />
          Available for Work
        </span>

        <button className="font-semibold flex items-center gap-2 bg-gradient bg-gradient-to-r from-blue-500  to-purple-500 bg-clip-text text-transparent transition-all hover:scale-105 ">
          Download CV
        </button>
      </p>
    </div>
  );
}
