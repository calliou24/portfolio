import { ProjectType } from "@/types/commonTypes";

import imageCraftify1 from "@/public/projects-screenshots/craftify/1.png";
import imageCraftify2 from "@/public/projects-screenshots/craftify/2.png";
import imageCraftify3 from "@/public/projects-screenshots/craftify/3.png";

import imageLinkShare1 from "@/public/projects-screenshots/linkshare/1.png";
import imageLinkShare2 from "@/public/projects-screenshots/linkshare/2.png";
import imageLinkShare3 from "@/public/projects-screenshots/linkshare/3.png";

import imageDictionary1 from "@/public/projects-screenshots/dictionary/1.png";
import imageDictionary2 from "@/public/projects-screenshots/dictionary/2.png";
import imageDictionary3 from "@/public/projects-screenshots/dictionary/3.png";

export const projects: ProjectType[] = [
  {
    title: "Craftify",
    description: "An app to create designs with a drag and drop system",
    date: "Apr 3, 2025",
    images: [imageCraftify1, imageCraftify2, imageCraftify3],
  },
  {
    title: "LinkShare",
    description: "A link sharing profile app.",
    date: "Apr 3, 2025",
    images: [imageLinkShare1, imageLinkShare2, imageLinkShare3],
  },
  {
    title: "Dictionary",
    description: "A dictionary app.",
    date: "Apr 3, 2025",
    images: [imageDictionary1, imageDictionary2, imageDictionary3],
  },
];
