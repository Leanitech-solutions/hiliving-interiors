import { projectsData } from "../data/projectsData";
import ProjectDetailClient from "./ProjectDetailClient";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return [
    { slug: "urban-haven" },
    { slug: "urban-heaven" },
    { slug: "serenity-villa" },
    { slug: "maple-heights" },
    { slug: "the-oak-residence" },
  ];
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const normalizedSlug = slug === "urban-heaven" ? "urban-haven" : slug;
  const project = projectsData[normalizedSlug];

  if (!project) {
    return {
      title: "Project Not Found | Hiliving Interiors",
    };
  }

  return {
    title: `${project.title} | Hiliving Interiors Bangalore`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const normalizedSlug = slug === "urban-heaven" ? "urban-haven" : slug;
  const project = projectsData[normalizedSlug];

  if (!project) {
    notFound();
  }

  return <ProjectDetailClient project={project} />;
}
