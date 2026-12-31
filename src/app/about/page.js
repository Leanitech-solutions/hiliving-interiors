import AboutClient from "./AboutClient";

export const metadata = {
  title: "About Us | HiLiving Interiors Bangalore — Crafting Spaces Since 2010",
  description:
    "Learn about HiLiving Interiors, an award-winning interior design studio in Bangalore crafting bespoke residential and commercial spaces since 2010 with 900+ delivered projects.",
  openGraph: {
    title: "About HiLiving Interiors | Award-Winning Interior Designers in Bangalore",
    description:
      "Discover our design philosophy, craftsmanship, and commitment to creating timeless, functional interiors across Bangalore.",
    type: "website",
  },
};

export default function AboutPage() {
  return <AboutClient />;
}
