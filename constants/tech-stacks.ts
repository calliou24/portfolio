import { TechStackType } from "@/types/commonTypes";

export const techStackList: Record<string, TechStackType[]> = {
  frontend: [
    {
      name: "React",
      propertyName: "react",
      description: "JavaScript library",
      bgColor: "bg-[#61DAFB]/5",
      image: "/app-icons/react.png",
    },
    {
      name: "Next.js",
      propertyName: "nextjs",
      description: "React framework",
      bgColor: "bg-neutral-500/5",
      image: "/app-icons/nextjs.png",
    },
    {
      name: "Tailwind",
      propertyName: "tailwind",
      description: "CSS framework",
      bgColor: "bg-[#3178C6]/5",
      image: "/app-icons/tailwind.png",
    },
    {
      name: "TypeScript",
      propertyName: "typescript",
      description: "Static types features",
      bgColor: "bg-[#3178C6]/5",
      image: "/app-icons/typescript.png",
    },
    {
      name: "JavaScript",
      propertyName: "javascript",
      description: "Dynamic types features",
      bgColor: "bg-[#f0dc4e]/5",
      image: "/app-icons/javascript.png",
    },
  ],
  backend: [
    {
      name: "Python",
      propertyName: "python",
      description: "Programming language",
      bgColor: "bg-[#fccc3a]/5",
      image: "/app-icons/python.png",
    },
    {
      name: "Golang",
      propertyName: "golang",
      description: "Programming language",
      bgColor: "bg-[#00aed9]/5",
      image: "/app-icons/golang.png",
    },
  ],
  devops: [
    {
      name: "Docker",
      propertyName: "docker",
      description: "Containerization platform",
      bgColor: "bg-[#1d63ed]/5",
      image: "/app-icons/docker.png",
    },
    {
      name: "Git",
      propertyName: "git",
      description: "Version control system",
      bgColor: "bg-[#f05033]/5",
      image: "/app-icons/git.png",
    },
    {
      name: "Linux",
      propertyName: "linux",
      description: "Operating system",
      bgColor: "bg-[#f6d330]/5",
      image: "/app-icons/linux.png",
    },
  ],
};
