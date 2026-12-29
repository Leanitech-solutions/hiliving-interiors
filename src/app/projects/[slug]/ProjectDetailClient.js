"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import ProjectDetailHero from "../../components/projects/detail/ProjectDetailHero";
import ProjectBeforeAfter from "../../components/projects/detail/ProjectBeforeAfter";
import ProjectStory from "../../components/projects/detail/ProjectStory";
import ProjectGallery from "../../components/projects/detail/ProjectGallery";
import ProjectSpecs from "../../components/projects/detail/ProjectSpecs";
import { projectsData } from "../data/projectsData";
import CtaBanner from "../../components/CtaBanner";
import Footer from "../../components/Footer";
import ConsultationModal from "../../components/ConsultationModal";

const RELATED_SERVICES = [
  { label: "Living Room Interiors", href: "/services/living-room" },
  { label: "Modular Kitchens", href: "/services/kitchen" },
  { label: "Bedroom & Wardrobes", href: "/services/bedroom" },
  { label: "False Ceiling", href: "/services/false-ceiling" },
];

export default function ProjectDetailClient({ project }) {
  const [modalOpen, setModalOpen] = useState(false);

  const similarProjects = Object.values(projectsData).filter(
    (p) => p.slug !== project?.slug
  );

  return (
    <div className="site-wrap">
      {/* 1. Global Navigation */}
      <Navbar onOpenModal={() => setModalOpen(true)} />

      {/* 2. Hero Section + Floating Key Meta Card */}
      <ProjectDetailHero project={project} />

      {/* 3. Before / After Transformation */}
      <ProjectBeforeAfter project={project} />

      {/* 4. Project Story */}
      <ProjectStory project={project} />

      {/* 5. Explore Space Gallery */}
      <ProjectGallery project={project} />

      {/* 6. Specifications & Scope */}
      <ProjectSpecs project={project} />

      {/* 7. Enquire Similar Design + Related Services & Similar Projects */}
      <section className="pdetail-related-section">
        <div className="pdetail-container">
          <div className="pdetail-enquire-card">
            <div>
              <h2 className="pdetail-enquire-title">
                Love the look of {project.title}?
              </h2>
              <p className="pdetail-enquire-sub">
                Book a free consultation with our designers to tailor a similar concept for your home in Bangalore.
              </p>
            </div>
            <button
              type="button"
              className="pdetail-enquire-btn"
              onClick={() => setModalOpen(true)}
            >
              Enquire About a Similar Design
            </button>
          </div>

          <div className="pdetail-links-grid">
            <div className="pdetail-links-box">
              <h3 className="pdetail-links-heading">Related Services</h3>
              <div className="pdetail-chips-row">
                {RELATED_SERVICES.map((srv) => (
                  <Link key={srv.href} href={srv.href} className="pdetail-link-chip">
                    {srv.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="pdetail-links-box">
              <h3 className="pdetail-links-heading">Similar Projects</h3>
              <div className="pdetail-chips-row">
                {similarProjects.map((sim) => (
                  <Link
                    key={sim.slug}
                    href={`/projects/${sim.slug}`}
                    className="pdetail-link-chip"
                  >
                    {sim.title} ({sim.location})
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CTA Banner */}
      <CtaBanner onOpenModal={() => setModalOpen(true)} />

      {/* 8. Footer */}
      <Footer onOpenModal={() => setModalOpen(true)} />

      {/* Free Design Consultation Modal */}
      <ConsultationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
