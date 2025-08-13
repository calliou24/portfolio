import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://alexisreyes.dev";
  return {
    name: "Alexis Reyes — Full Stack Developer",
    short_name: "Alexis Reyes",
    description:
      "Full Stack Developer specializing in modern web apps, performance, and UX.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#0ea5e9",
    theme_color: "#0ea5e9",
    id: siteUrl,
    icons: [
      { src: "/icon", sizes: "192x192", type: "image/png" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png", purpose: "maskable" },
    ],
  };
}
