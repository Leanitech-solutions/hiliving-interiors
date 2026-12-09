"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import ContactHero from "../components/contact/ContactHero";
import CtaBanner from "../components/CtaBanner";
import Footer from "../components/Footer";
import ConsultationModal from "../components/ConsultationModal";

export default function ContactPage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="site-wrap contact-page-wrap">
      {/* 1. Navigation */}
      <Navbar onOpenModal={() => setModalOpen(true)} />

      {/* 2. Contact Hero + Info Cards */}
      <ContactHero />

      {/* 3. CTA Banner */}
      <CtaBanner onOpenModal={() => setModalOpen(true)} />

      {/* 4. Footer */}
      <Footer onOpenModal={() => setModalOpen(true)} />

      {/* Consultation Modal */}
      <ConsultationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
