"use client";

import Image from "next/image";

export default function ProjectsHero() {
  return (
    <section className="projects-hero" id="projects-hero">
      <div className="projects-hero-bg-wrap">
        <Image
          src="https://res.cloudinary.com/g0vjdx0h/image/upload/v1798790035/hiliving/images/figma/projects-hero-bg.png"
          alt="Hiliving Interiors Luxury Projects"
          fill
          priority
          sizes="100vw"
          className="projects-hero-bg"
          style={{ objectFit: "cover" }}
        />
        <div className="projects-hero-overlay" />
      </div>

      <div className="projects-hero-content">
        <p className="projects-hero-tagline">Spaces Designed With Purpose</p>
        <h1 className="projects-hero-title">Our Projects</h1>
        <p className="projects-hero-subtitle">
          Explore thoughtfully designed spaces that combine{" "}
          <br className="projects-hero-break" />
          creativity, functionality and timeless elegance.
        </p>
      </div>
    </section>
  );
}
