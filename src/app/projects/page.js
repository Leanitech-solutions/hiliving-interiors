import ProjectsClient from "./ProjectsClient";

export const metadata = {
  title: "Interior Design Projects & Portfolio | HiLiving Interiors Bangalore",
  description:
    "Browse completed apartment, villa, and full-home interior design projects by HiLiving Interiors across Whitefield, Sarjapur Road, Indiranagar, and Jayanagar in Bangalore.",
  openGraph: {
    title: "HiLiving Interiors Portfolio | Completed Residential Projects",
    description:
      "Explore our residential interior design portfolio in Bangalore with project specifications, before-and-after transformations, and room galleries.",
    type: "website",
  },
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}
