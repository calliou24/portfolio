import { TechStackType } from "@/types/commonTypes";

export const techStackList: Record<string, TechStackType[]> = {
  frontend: [
    {
      name: "React",
      propertyName: "react",
      description: "JavaScript library",
      bgColor: "bg-[#61DAFB]/20",
    },
    {
      name: "Next.js",
      propertyName: "nextjs",
      description: "React framework",
      bgColor: "bg-neutral-200",
    },
    {
      name: "Tailwind",
      propertyName: "tailwind",
      description: "CSS framework",
      bgColor: "bg-[#3178C6]/20",
    },
    {
      name: "TypeScript",
      propertyName: "typescript",
      description: "Static types features",
      bgColor: "bg-[#3178C6]/20",
    },
    {
      name: "JavaScript",
      propertyName: "javascript",
      description: "Dynamic types features",
      bgColor: "bg-[#f0dc4e]/20",
    },
  ],
  backend: [
    {
      name: "Python",
      propertyName: "python",
      description: "Programming language",
      bgColor: "bg-[#fccc3a]/20",
    },
    {
      name: "Golang",
      propertyName: "golang",
      description: "Programming language",
      bgColor: "bg-[#00aed9]/20",
    },
  ],
  devops: [
    {
      name: "Docker",
      propertyName: "docker",
      description: "Containerization platform",
      bgColor: "bg-[#1d63ed]/20",
    },
    {
      name: "Git",
      propertyName: "git",
      description: "Version control system",
      bgColor: "bg-[#f05033]/20",
    },
    {
      name: "Linux",
      propertyName: "linux",
      description: "Operating system",
      bgColor: "bg-[#f6d330]/20",
    },
  ],
};
