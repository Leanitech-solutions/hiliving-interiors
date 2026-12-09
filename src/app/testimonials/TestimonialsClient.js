"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import TestimonialsHero from "../components/testimonials/TestimonialsHero";
import TestimonialsExperience from "../components/testimonials/TestimonialsExperience";
import TestimonialsClientsSay from "../components/testimonials/TestimonialsClientsSay";
import TestimonialsGoogleReviews from "../components/testimonials/TestimonialsGoogleReviews";
import CtaBanner from "../components/CtaBanner";
import Footer from "../components/Footer";
import ConsultationModal from "../components/ConsultationModal";

export default function TestimonialsClient({ googleReviews }) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="site-wrap testimonials-page-wrap">
      {/* 1. Navigation */}
      <Navbar onOpenModal={() => setModalOpen(true)} />

      {/* 2. Hero Intro */}
      <TestimonialsHero />

      {/* 3. The HiLiving Experience */}
      <TestimonialsExperience />

      {/* 4. What Our Clients Say */}
      <TestimonialsClientsSay />

      {/* 5. Google Reviews */}
      <TestimonialsGoogleReviews reviews={googleReviews} />

      {/* 6. CTA Banner */}
      <CtaBanner onOpenModal={() => setModalOpen(true)} />

      {/* 7. Footer */}
      <Footer onOpenModal={() => setModalOpen(true)} />

      {/* Consultation Modal */}
      <ConsultationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
