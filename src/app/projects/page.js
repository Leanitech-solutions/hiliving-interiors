"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import ProjectsHero from "../components/projects/ProjectsHero";
import ProjectsGrid from "../components/projects/ProjectsGrid";
import CtaBanner from "../components/CtaBanner";
import Footer from "../components/Footer";
import ConsultationModal from "../components/ConsultationModal";

export default function ProjectsPage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="site-wrap">
      {/* 1. Navigation */}
      <Navbar onOpenModal={() => setModalOpen(true)} />

      {/* 2. Projects Hero */}
      <ProjectsHero />

      {/* 3. Projects Grid (4 Featured Projects) */}
      <ProjectsGrid onOpenModal={() => setModalOpen(true)} />

      {/* 4. CTA Banner (Ready to Design Your Dream Space) */}
      <CtaBanner onOpenModal={() => setModalOpen(true)} />

      {/* 5. Footer */}
      <Footer onOpenModal={() => setModalOpen(true)} />

      {/* Consultation Modal */}
      <ConsultationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
