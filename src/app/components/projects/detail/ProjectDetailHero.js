"use client";

import Image from "next/image";
import Link from "next/link";

export default function ProjectDetailHero({ project }) {
  if (!project) return null;

  return (
    <section className="pdetail-hero-section">
      <div className="pdetail-hero-banner">
        <Image
          src={project.images.hero}
          alt={project.title}
          fill
          priority
          sizes="100vw"
          className="pdetail-hero-bg-img"
          style={{ objectFit: "cover" }}
        />
        <div className="pdetail-hero-overlay" />

        <div className="pdetail-hero-inner">
          {/* Breadcrumb Navigation */}
          <nav className="pdetail-breadcrumb" aria-label="Breadcrumb">
            <Link href="/" className="pdetail-breadcrumb-link">
              Home
            </Link>
            <span className="pdetail-breadcrumb-sep">&gt;</span>
            <Link href="/projects" className="pdetail-breadcrumb-link">
              Projects
            </Link>
            <span className="pdetail-breadcrumb-sep">&gt;</span>
            <span className="pdetail-breadcrumb-current">
              {project.breadcrumb || project.title}
            </span>
          </nav>

          {/* Hero Header Content */}
          <div className="pdetail-hero-content">
            <h1 className="pdetail-hero-title">{project.title}</h1>

            <div className="pdetail-hero-location">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#C7A464"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>{project.location}</span>
            </div>

            <p className="pdetail-hero-desc">{project.description}</p>
          </div>
        </div>
      </div>

      {/* Floating Key Meta Card */}
      <div className="pdetail-meta-card-wrap">
        <div className="pdetail-meta-card">
          {/* 1. Project Type */}
          <div className="pdetail-meta-col">
            <div className="pdetail-meta-icon">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#1E1E1E"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 9.5L12 3l9 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 20.5v-11z" />
                <path d="M9 22V12h6v10" />
              </svg>
            </div>
            <div className="pdetail-meta-text">
              <span className="pdetail-meta-label">Project Type</span>
              <span className="pdetail-meta-val">{project.meta.projectType}</span>
            </div>
          </div>

          {/* 2. Design Style */}
          <div className="pdetail-meta-col">
            <div className="pdetail-meta-icon">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#1E1E1E"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
              </svg>
            </div>
            <div className="pdetail-meta-text">
              <span className="pdetail-meta-label">Design Style</span>
              <span className="pdetail-meta-val">{project.meta.designStyle}</span>
            </div>
          </div>

          {/* 3. Area */}
          <div className="pdetail-meta-col">
            <div className="pdetail-meta-icon">
              <svg
                width="30"
                height="26"
                viewBox="0 0 24 20"
                fill="none"
                stroke="#1E1E1E"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="4" width="20" height="12" rx="2" />
                <line x1="6" y1="4" x2="6" y2="9" />
                <line x1="10" y1="4" x2="10" y2="8" />
                <line x1="14" y1="4" x2="14" y2="9" />
                <line x1="18" y1="4" x2="18" y2="8" />
              </svg>
            </div>
            <div className="pdetail-meta-text">
              <span className="pdetail-meta-label">Area</span>
              <span className="pdetail-meta-val">{project.meta.area}</span>
            </div>
          </div>

          {/* 4. Designed By */}
          <div className="pdetail-meta-col">
            <div className="pdetail-meta-icon">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#1E1E1E"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
            <div className="pdetail-meta-text">
              <span className="pdetail-meta-label">Designed By</span>
              <span className="pdetail-meta-val">{project.meta.designedBy}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
