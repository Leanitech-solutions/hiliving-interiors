"use client";

import Image from "next/image";

export default function ProjectStory({ project }) {
  if (!project) return null;

  return (
    <section className="pdetail-story-section" id="story">
      <div className="pdetail-container">
        <div className="pdetail-story-grid">
          {/* Left Column: Story Text */}
          <div className="pdetail-story-content">
            <h2 className="pdetail-section-title">Project Story</h2>
            <p className="pdetail-story-desc">{project.story}</p>
          </div>

          {/* Right Column: Photo with offset brown accent frame */}
          <div className="pdetail-story-visual">
            <div className="pdetail-story-offset-bg" aria-hidden="true" />
            <div className="pdetail-story-img-wrap">
              <Image
                src={project.images.story}
                alt={`${project.title} dining and living architectural details`}
                fill
                sizes="(max-width: 1024px) 100vw, 700px"
                className="pdetail-story-img"
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
