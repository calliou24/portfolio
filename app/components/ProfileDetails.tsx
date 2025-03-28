"use client";
import { titleBG, titleStyle } from "@/constants/styles";
import { Dot } from "lucide-react";
import * as motion from "motion/react-client";

export default function ProfileDetails() {
  const handleDownloadResume = () => {
    window.open("/resume.pdf", "_blank");
  };

  return (
    <div
      id="home"
      className="flex flex-col items-center justify-center h-full "
    >
      <header>
        <h1 className={`${titleStyle} text-center`}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, 1],
              y: [-50, 0],
              transition: {
                duration: 0.5,
              },
            }}
            className={`${titleBG} inline-block`}
          >
            <span className="text-black">Building</span> Quality Software
            Solutions
          </motion.div>
        </h1>
      </header>
      <div className="flex items-center justify-center gap-2">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1] }}
          className="text-lg mt-5 text-center"
        >
          Hi
          <motion.div
            className="inline-block cursor-default"
            whileHover={{ rotate: 30, scale: 2 }}
          >
            👋
          </motion.div>
          , I'm <b className="underline">Alexis Ortega</b>. A passionate
          Software Developer that turn ideas into reality through code. I create
          functional, impactful, and user-friendly applications that inspire and
          innovate.
        </motion.div>
      </div>
      <p className="mt-5 flex items-center gap-2">
        <span className="font-semibold flex items-center relative">
          <Dot className="size-15 text-emerald-400 absolute left-[-40px]" />
          Available for Work
        </span>

        <button
          onClick={handleDownloadResume}
          className="font-semibold flex items-center gap-2 bg-gradient bg-gradient-to-r from-blue-500  to-blue-800 bg-clip-text text-transparent transition-all hover:scale-105 "
        >
          Download CV
        </button>
      </p>
    </div>
  );
}
