"use client";

import { useState } from "react";
import Navbar from "../../components/Navbar";
import ServiceHero from "../../components/services/ServiceHero";
import ServiceStylesGallery from "../../components/services/ServiceStylesGallery";
import CtaBanner from "../../components/CtaBanner";
import Footer from "../../components/Footer";
import ConsultationModal from "../../components/ConsultationModal";

export default function ServiceDetailClient({ service }) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="site-wrap">
      {/* 1. Global Navigation */}
      <Navbar onOpenModal={() => setModalOpen(true)} />

      {/* 2. Hero Section */}
      <ServiceHero service={service} />

      {/* 3. Section-by-Section 5 Styles Gallery */}
      <ServiceStylesGallery
        styles={service.styles}
        serviceName={service.name}
        onOpenModal={() => setModalOpen(true)}
      />

      {/* 4. Ready To Design Your Dream Space (Common Component) */}
      <CtaBanner onOpenModal={() => setModalOpen(true)} />

      {/* 5. Footer */}
      <Footer onOpenModal={() => setModalOpen(true)} />

      {/* Free Design Consultation Modal */}
      <ConsultationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
