"use client";

import { useState } from "react";

const cardsData = [
  {
    quote:
      "“Really happy with our home interior. Team listened to what we wanted and finished on time. Quality is very good, worth the money.”",
    name: "Priya Sharma",
    initials: "PS",
    role: "Homeowner",
  },
  {
    quote:
      "“Good experience with Hiliving. Design was simple and practical for our family. Staff was polite and cleared all our doubts.”",
    name: "Rohit Verma",
    initials: "RV",
    role: "Homeowner",
  },
  {
    quote:
      "“They did our 2BHK interior very nicely. Work was clean and neat. We liked the colour and storage ideas they suggested.”",
    name: "Anitha Reddy",
    initials: "AR",
    role: "2BHK Homeowner",
  },
  {
    quote:
      "“From design to finishing, everything was smooth. No hidden charges and work completed as promised. We are happy with the final look.”",
    name: "Vikram Patel",
    initials: "VP",
    role: "Homeowner",
  },
  {
    quote:
      "“Very professional team. They understood our small budget and still gave a beautiful design. Our home looks so much better now.”",
    name: "Sneha Iyer",
    initials: "SI",
    role: "Homeowner",
  },
  {
    quote:
      "“We chose Hiliving Interior for our new flat in Bangalore. Their team was very friendly and the work was done before we shifted. Kitchen and wardrobe finishing is really good.”",
    name: "Arjun Nair",
    initials: "AN",
    role: "Homeowner, Bangalore",
  },
  {
    quote:
      "“Hiliving Interior did a great job for our home. We just told them our ideas and they made it even better. Very honest pricing and good finishing. Highly recommended.”",
    name: "Kavita Singh",
    initials: "KS",
    role: "Homeowner",
  },
];

export default function TestimonialsClientsSay() {
  const [activeSlide, setActiveSlide] = useState(0);
  const totalSlides = cardsData.length;

  const visibleCards = [0, 1, 2].map(
    (offset) => cardsData[(activeSlide + offset) % totalSlides]
  );

  const handlePrev = () => {
    setActiveSlide((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  return (
    <section className="testimonials-card-section">
      <div className="testimonials-card-wrapper">
        {/* Left Arrow Button */}
        <button
          className="testimonials-nav-arrow arrow-left"
          onClick={handlePrev}
          aria-label="Previous client testimonial"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>

        {/* Outer White Card Container */}
        <div className="testimonials-card-container">
          <div className="testimonials-card-header">
            <h2 className="testimonials-sec-title">What Our Clients Say</h2>
            <p className="testimonials-sec-subtitle">
              Kind words from our wonderful clients who trusted us with their dream spaces.
            </p>
          </div>

          {/* 3 Visible Client Quote Cards */}
          <div className="testimonials-clients-grid">
            {visibleCards.map((card, idx) => (
              <div key={`${card.name}-${idx}`} className="testimonials-quote-card">
                <p className="testimonials-quote-text">{card.quote}</p>

                {/* 5 Gold Stars */}
                <div className="testimonials-stars-row">
                  {[...Array(5)].map((_, sIdx) => (
                    <svg
                      key={sIdx}
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="#F7C033"
                      stroke="#F7C033"
                      strokeWidth="1"
                    >
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                </div>

                {/* Client Profile */}
                <div className="testimonials-client-profile">
                  <div className="testimonials-avatar-circle" aria-hidden="true">
                    {card.initials}
                  </div>
                  <div className="testimonials-client-meta">
                    <span className="testimonials-client-name">{card.name}</span>
                    <span className="testimonials-client-role">{card.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination Dots */}
          <div className="testimonials-pagination-dots">
            {Array.from({ length: totalSlides }).map((_, idx) => (
              <button
                key={idx}
                className={`testimonials-dot ${activeSlide === idx ? "active" : ""}`}
                onClick={() => setActiveSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Right Arrow Button */}
        <button
          className="testimonials-nav-arrow arrow-right"
          onClick={handleNext}
          aria-label="Next client testimonial"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
      </div>
    </section>
  );
}
