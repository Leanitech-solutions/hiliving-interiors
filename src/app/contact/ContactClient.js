"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import ContactHero from "../components/contact/ContactHero";
import ContactFormSection from "../components/contact/ContactFormSection";
import CtaBanner from "../components/CtaBanner";
import Footer from "../components/Footer";
import ConsultationModal from "../components/ConsultationModal";

export default function ContactClient() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="site-wrap contact-page-wrap">
      {/* 1. Navigation */}
      <Navbar onOpenModal={() => setModalOpen(true)} />

      {/* 2. Contact Hero + Info Cards */}
      <ContactHero />

      {/* 3. Callback / Enquiry Form */}
      <ContactFormSection />

      {/* 4. CTA Banner */}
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
