import type { MetadataRoute } from "next";
import { NAV_ROUTES, PROJECTS } from "@/lib/portfolio-data";

const BASE_URL = "https://sithavan-portfolio-next-one.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["/", "/portfolio", ...NAV_ROUTES.filter((r) => r.href !== "/").map((r) => r.href)];
  const projectRoutes = PROJECTS.map((project) => `/projects/${project.slug}`);
  const allRoutes = Array.from(new Set([...staticRoutes, ...projectRoutes]));

  return allRoutes.map((route) => ({
    url: `${BASE_URL}${route}`,
    changeFrequency: "monthly",
    priority: route === "/" || route === "/portfolio" ? 1 : 0.8,
  }));
}
