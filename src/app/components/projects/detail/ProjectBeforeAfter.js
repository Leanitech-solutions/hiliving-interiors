"use client";

import BeforeAfterSlider from "../../common/BeforeAfterSlider";

export default function ProjectBeforeAfter({ project }) {
  if (!project) return null;

  return (
    <section className="pdetail-ba-section" id="transformation">
      <div className="pdetail-container">
        <div className="pdetail-ba-img-container">
          <BeforeAfterSlider
            beforeImage={project.images.before}
            afterImage={project.images.after}
            beforeAlt={`${project.title} - Before transformation`}
            afterAlt={`${project.title} - After completed interior design`}
            variant="project"
            initialState="after"
            priority
          />
        </div>
      </div>
    </section>
  );
}
