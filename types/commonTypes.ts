export type TechStackType = {
  name: string;
  propertyName: string;
  description: string;
  bgColor?: string;
  image: string;
};

export type ProjectType = {
  title: string;
  propertyName: string;
  description: string;
  date: string;
  images: string[];
  link: string;
};

export type ServiceType = {
  title: string;
  description: string;
  image: string;
  bulletPoints: string[];
};
