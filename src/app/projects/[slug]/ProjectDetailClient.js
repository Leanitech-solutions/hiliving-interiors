"use client";

import { useState } from "react";
import Navbar from "../../components/Navbar";
import ProjectDetailHero from "../../components/projects/detail/ProjectDetailHero";
import ProjectBeforeAfter from "../../components/projects/detail/ProjectBeforeAfter";
import ProjectStory from "../../components/projects/detail/ProjectStory";
import ProjectGallery from "../../components/projects/detail/ProjectGallery";
import ProjectSpecs from "../../components/projects/detail/ProjectSpecs";
import CtaBanner from "../../components/CtaBanner";
import Footer from "../../components/Footer";
import ConsultationModal from "../../components/ConsultationModal";

export default function ProjectDetailClient({ project }) {
  const [modalOpen, setModalOpen] = useState(false);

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

      {/* 7. CTA Banner */}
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
