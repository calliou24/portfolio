import { StaticImageData } from "next/image";

export type TechStackType = {
  name: string;
  propertyName: string;
  description: string;
  bgColor?: string;
};

export type ProjectType = {
  title: string;
  description: string;
  date: string;
  images: StaticImageData[];
};
