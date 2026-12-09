import { servicesData, servicesList } from "../data/servicesData";
import ServiceDetailClient from "./ServiceDetailClient";
import { notFound } from "next/navigation";

// Normalize common alternative slug aliases
const slugAliases = {
  "bed-room": "bedroom",
  "tv-room": "tv-unit",
  "dinning-room": "dining-room",
  "puja-room": "pooja-room",
  "puja-unit": "pooja-room",
  "ceiling": "false-ceiling",
};

export function generateStaticParams() {
  const primarySlugs = servicesList.map((item) => ({ slug: item.slug }));
  const aliasSlugs = Object.keys(slugAliases).map((alias) => ({ slug: alias }));
  return [...primarySlugs, ...aliasSlugs];
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const normalized = slugAliases[slug] || slug;
  const service = servicesData[normalized];

  if (!service) {
    return {
      title: "Service Not Found | Hiliving Interiors Bangalore",
    };
  }

  return {
    title: `${service.title} | Hiliving Interiors Bangalore`,
    description: service.description,
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const normalized = slugAliases[slug] || slug;
  const service = servicesData[normalized];

  if (!service) {
    notFound();
  }

  return <ServiceDetailClient service={service} />;
}
