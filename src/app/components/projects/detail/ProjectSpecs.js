"use client";

import Image from "next/image";

export default function ProjectSpecs({ project }) {
  if (!project) return null;

  return (
    <section className="pdetail-specs-section" id="specifications">
      <div className="pdetail-container">
        <div className="pdetail-specs-grid">
          {/* Left Column: 4 Specification Rows */}
          <div className="pdetail-specs-list">
            {/* 1. Property Type */}
            <div className="pdetail-spec-item">
              <div className="pdetail-spec-badge">
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#522504"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2 4v16" />
                  <path d="M2 8h18a2 2 0 0 1 2 2v10" />
                  <path d="M2 17h20" />
                  <path d="M6 8v9" />
                </svg>
              </div>
              <span className="pdetail-spec-value">{project.specs.propertyType}</span>
            </div>

            {/* 2. Duration */}
            <div className="pdetail-spec-item">
              <div className="pdetail-spec-badge">
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#522504"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <span className="pdetail-spec-value">{project.specs.duration}</span>
            </div>

            {/* 3. Year */}
            <div className="pdetail-spec-item">
              <div className="pdetail-spec-badge">
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#522504"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
              </div>
              <span className="pdetail-spec-value">{project.specs.year}</span>
            </div>

            {/* 4. Scope */}
            <div className="pdetail-spec-item">
              <div className="pdetail-spec-badge">
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#522504"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                  <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
                  <line x1="9" y1="12" x2="11" y2="12" />
                  <line x1="9" y1="16" x2="11" y2="16" />
                  <line x1="13" y1="12" x2="15" y2="12" />
                  <line x1="13" y1="16" x2="15" y2="16" />
                </svg>
              </div>
              <span className="pdetail-spec-value">{project.specs.scope}</span>
            </div>
          </div>

          {/* Right Column: Foyer / Entrance Image */}
          <div className="pdetail-specs-visual">
            <div className="pdetail-specs-img-wrap">
              <Image
                src={project.images.specs}
                alt={`${project.title} entrance foyer design`}
                fill
                sizes="(max-width: 1024px) 100vw, 700px"
                className="pdetail-specs-img"
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
