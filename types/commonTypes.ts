export type TechStackType = {
  name: string;
  propertyName: string;
  description: { [key: string]: string };
  bgColor?: string;
  image: string;
};

export type ProjectType = {
  title: string;
  propertyName: string;
  description: { [key: string]: string };
  date: { [key: string]: string };
  images: string[];
  link: string;
};

export type ServiceType = {
  title: { [key: string]: string };
  description: { [key: string]: string };
  image: string;
  bulletPoints: { [key: string]: string }[];
};

export type ExperienceType = {
  title: { [key: string]: string };
  company: string;
  date: { [key: string]: string };
  bulletList: { [key: string]: string }[];
  link?: string;
  active: boolean;
};
