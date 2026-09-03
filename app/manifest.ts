import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ToolMonk — Free Online Tools",
    short_name: "ToolMonk",
    description:
      "Free online tools for developers, designers, students, and professionals.",
    start_url: "/",
    display: "standalone",
    theme_color: "#ff5c57",
    background_color: "#0a0a0a",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
