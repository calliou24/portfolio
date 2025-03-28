import { ServiceType } from "@/types/commonTypes";

export const services: ServiceType[] = [
  {
    title: "Web Development",
    description:
      "Building fast, scalable, and user-friendly full-stack web apps.",
    image: "/services/webapp.webp",
    bulletPoints: [
      "Mobile-friendly designs.",
      "Optimized for performance.",
      "Custom features for your business.",
      "SEO best practices.",
    ],
  },
  {
    title: "Backend APIs",
    description:
      "Creating secure, scalable APIs for seamless system communication.",
    image: "/services/backend.webp",
    bulletPoints: [
      "Scalable API development.",
      "Third-party integrations.",
      "Efficient database handling.",
      "Clear documentation.",
    ],
  },
  {
    title: "UI/UX Design",
    description:
      "Designing intuitive, aesthetically pleasing, and user-friendly interfaces.",
    image: "/services/ui.webp",
    bulletPoints: [
      "User-centered design.",
      "Brand consistency.",
      "Engaging components.",
      "Prototyping and testing.",
    ],
  },
  {
    title: "Code Base Maintenance",
    description: "Keeping your codebase clean, efficient, and up-to-date.",
    image: "/services/codebase.webp",
    bulletPoints: [
      "Refactoring for clarity.",
      "Updates & Migration.",
      "Bug fixes and optimizations.",
      "Code reviews and improvements.",
    ],
  },
];
