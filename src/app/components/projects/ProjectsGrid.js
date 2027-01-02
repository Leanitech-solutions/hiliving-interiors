"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const PROJECTS = [
  {
    id: "urban-haven",
    category: "Apartment",
    title: "Urban Haven Residence",
    location: "Whitefield, Bangalore",
    img: "https://res.cloudinary.com/g0vjdx0h/image/upload/v1798790027/hiliving/images/figma/project/Urban_Haven_Residence.png",
    alt: "Urban Haven Residence contemporary luxury interior by Hiliving Interiors in Whitefield Bangalore",
  },
  {
    id: "serenity-villa",
    category: "Villa",
    title: "Serenity Villa",
    location: "Sarjapur Road, Bangalore",
    img: "https://res.cloudinary.com/g0vjdx0h/image/upload/v1798790026/hiliving/images/figma/project/Serenity_Villa.png",
    alt: "Serenity Villa modern luxury villa living room on Sarjapur Road Bangalore",
  },
  {
    id: "maple-heights",
    category: "Apartment",
    title: "Maple Heights Apartment",
    location: "Indiranagar, Bangalore",
    img: "https://res.cloudinary.com/g0vjdx0h/image/upload/v1798790027/hiliving/images/figma/project/Maple_Heights_Apartment.png",
    alt: "Maple Heights Apartment elegant living and pooja interior in Indiranagar Bangalore",
  },
  {
    id: "the-oak-residence",
    category: "Full Home",
    title: "The Oak Residence",
    location: "Jayanagar, Bangalore",
    img: "https://res.cloudinary.com/g0vjdx0h/image/upload/v1798790026/hiliving/images/figma/project/The_Oak_Residence.png",
    alt: "The Oak Residence warm wooden textures and spacious living room in Jayanagar Bangalore",
  },
];

const FILTERS = ["All", "Apartment", "Villa", "Full Home"];

export default function ProjectsGrid() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section className="projects-grid-section" id="projects-grid">
      <div className="projects-grid-container">
        <div
          className="projects-filter-bar"
          role="tablist"
          aria-label="Filter projects by property type"
        >
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`projects-filter-pill${isActive ? " is-active" : ""}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter === "All" ? "All Projects" : filter}
              </button>
            );
          })}
        </div>

        <div className="projects-cards-grid">
          {filteredProjects.map((p, idx) => (
            <Link
              key={p.id}
              href={`/projects/${p.id}`}
              className="projects-card"
              aria-label={`View ${p.title} project details`}
              style={{
                textDecoration: "none",
                color: "inherit",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div className="projects-card-img-wrap">
                <Image
                  src={p.img}
                  alt={p.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 640px"
                  className="projects-card-img"
                  style={{ objectFit: "cover" }}
                  priority={idx < 2}
                />
              </div>

              <div className="projects-card-banner">
                <h2 className="projects-card-title">{p.title}</h2>
                <div className="projects-card-meta-row">
                  <div className="projects-card-location">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#E3B45C"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <span>{p.location}</span>
                  </div>

                  <span className="projects-card-view-btn">
                    <span>View Project</span>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#522504"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
