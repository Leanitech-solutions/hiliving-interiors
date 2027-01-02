"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const OVERFLOW_CHAR_LIMIT = 210;

export default function TestimonialsGoogleReviews({ reviews = [] }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeModalReview, setActiveModalReview] = useState(null);
  const totalSlides = Math.max(1, Math.ceil(reviews.length / 2));

  const handlePrev = () => {
    setActiveSlide((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveModalReview(null);
      }
    };
    if (activeModalReview) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeModalReview]);

  // Pick 2 reviews for the current slide
  const currentReviews =
    reviews.length === 0
      ? []
      : reviews.length === 1
        ? [reviews[0]]
        : [
            reviews[(activeSlide * 2) % reviews.length],
            reviews[(activeSlide * 2 + 1) % reviews.length],
          ];

  return (
    <section className="testimonials-card-section" id="google-reviews">
      <div className="testimonials-card-wrapper">
        {/* Left Arrow Button */}
        <button
          className="testimonials-nav-arrow arrow-left"
          onClick={handlePrev}
          aria-label="Previous Google reviews"
          type="button"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>

        {/* Outer White Card Container */}
        <div className="testimonials-card-container">
          <div className="testimonials-card-header">
            <h2 className="testimonials-sec-title">Google Reviews</h2>
            <p className="testimonials-sec-subtitle">
              See what our clients are saying about us on Google.
            </p>
          </div>

          {/* Google Reviews Grid (3 Cards: Rating Summary + 2 Live Client Reviews) */}
          <div className="testimonials-google-grid">
            {/* 1. Overall Rating Card */}
            <div className="testimonials-google-rating-card">
              <div className="testimonials-google-rating-top">
                <div className="testimonials-google-logo-wrap">
                  <Image
                    src="https://res.cloudinary.com/g0vjdx0h/image/upload/v1798790149/hiliving/images/testimonials/google-rating-logo.png"
                    alt="Google"
                    width={86}
                    height={86}
                    className="testimonials-google-big-logo"
                  />
                </div>
                <div className="testimonials-google-rating-info">
                  <h3 className="testimonials-google-rating-title">
                    Google Ratings
                  </h3>
                  <div className="testimonials-google-score-row">
                    <span className="testimonials-google-score">4.9</span>
                    <div className="testimonials-stars-inline">
                      {[...Array(5)].map((_, sIdx) => (
                        <svg
                          key={sIdx}
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="#F7C033"
                          stroke="#F7C033"
                          strokeWidth="1"
                        >
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="testimonials-google-projects-count">
                900+ Projects
              </div>

              <a
                href="https://www.google.com/search?q=hiliving+interiors+bangalore+reviews"
                target="_blank"
                rel="noopener noreferrer"
                className="testimonials-google-cta-btn"
              >
                <span>View On Google</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </a>
            </div>

            {/* 2 & 3. Real Customer Reviews from google_reviews.md */}
            {currentReviews.map((review, idx) => {
              const isOverflow = review.text.length > OVERFLOW_CHAR_LIMIT;
              const displayText = isOverflow
                ? review.text.slice(0, OVERFLOW_CHAR_LIMIT).trim()
                : review.text;

              return (
                <div
                  key={`${review.id}-${idx}`}
                  className="testimonials-google-review-card"
                >
                  <div className="testimonials-review-card-top-content">
                    <div className="testimonials-review-card-header">
                      <div className="testimonials-review-author-wrap">
                        <div
                          className="testimonials-avatar-circle sm"
                          aria-hidden="true"
                        >
                          {review.initials}
                        </div>
                        <div className="testimonials-review-author-meta">
                          <span className="testimonials-review-author-name">
                            {review.name}
                          </span>
                          <span className="testimonials-review-date">
                            {review.date}
                          </span>
                        </div>
                      </div>
                      <div className="testimonials-google-icon-wrap">
                        <Image
                          src="https://res.cloudinary.com/g0vjdx0h/image/upload/v1798790149/hiliving/images/testimonials/google-review-badge.png"
                          alt="Google"
                          width={26}
                          height={26}
                          className="testimonials-google-small-logo"
                        />
                      </div>
                    </div>

                    {/* 5 Stars */}
                    <div className="testimonials-review-stars">
                      {[...Array(review.rating)].map((_, sIdx) => (
                        <svg
                          key={sIdx}
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="#F7C033"
                          stroke="#F7C033"
                          strokeWidth="1"
                        >
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                        </svg>
                      ))}
                    </div>

                    {/* Review Body (Truncated if overflow with 'more...' link) */}
                    <p className="testimonials-review-body">
                      {displayText}
                      {isOverflow && (
                        <>
                          {" "}
                          <button
                            type="button"
                            className="testimonials-read-more"
                            onClick={() => setActiveModalReview(review)}
                            aria-label={`Read full review by ${review.name}`}
                          >
                            more...
                          </button>
                        </>
                      )}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pagination Dots */}
          <div className="testimonials-pagination-dots">
            {Array.from({ length: totalSlides }).map((_, idx) => (
              <button
                key={idx}
                className={`testimonials-dot ${
                  activeSlide === idx ? "active" : ""
                }`}
                onClick={() => setActiveSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                type="button"
              />
            ))}
          </div>
        </div>

        {/* Right Arrow Button */}
        <button
          className="testimonials-nav-arrow arrow-right"
          onClick={handleNext}
          aria-label="Next Google reviews"
          type="button"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
      </div>

      {/* Review Details Modal Popup (For Full Review on 'more...' click) */}
      {activeModalReview && (
        <div
          className="testimonials-review-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={`Full Google Review by ${activeModalReview.name}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setActiveModalReview(null);
            }
          }}
        >
          <div className="testimonials-review-modal-card">
            {/* Modal Header */}
            <div className="testimonials-review-modal-header">
              <div className="testimonials-review-author-wrap">
                <div
                  className="testimonials-avatar-circle"
                  aria-hidden="true"
                >
                  {activeModalReview.initials}
                </div>
                <div className="testimonials-review-author-meta">
                  <div className="testimonials-modal-author-row">
                    <span className="testimonials-review-modal-name">
                      {activeModalReview.name}
                    </span>
                    <span className="testimonials-modal-verified-badge">
                      Verified Review
                    </span>
                  </div>
                  <span className="testimonials-review-date">
                    Posted on Google • {activeModalReview.date}
                  </span>
                  <div className="testimonials-stars-inline" style={{ marginTop: "4px" }}>
                    {[...Array(activeModalReview.rating)].map((_, sIdx) => (
                      <svg
                        key={sIdx}
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="#F7C033"
                        stroke="#F7C033"
                        strokeWidth="1"
                      >
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>

              <div className="testimonials-modal-header-actions">
                <Image
                  src="https://res.cloudinary.com/g0vjdx0h/image/upload/v1798790149/hiliving/images/testimonials/google-review-badge.png"
                  alt="Google"
                  width={30}
                  height={30}
                  className="testimonials-google-small-logo"
                />
                <button
                  type="button"
                  className="testimonials-modal-close"
                  onClick={() => setActiveModalReview(null)}
                  aria-label="Close review"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              </div>
            </div>

            {/* Modal Body with Full Review Text (Owner responses omitted as instructed) */}
            <div className="testimonials-review-modal-body">
              {activeModalReview.text}
            </div>

            {/* Modal Footer with Direct Link to Google Maps Review */}
            <div className="testimonials-review-modal-footer">
              <span className="testimonials-modal-footer-caption">
                Published on Google Maps
              </span>
              <a
                href={activeModalReview.link}
                target="_blank"
                rel="noopener noreferrer"
                className="testimonials-modal-google-link"
              >
                <span>View Original On Google</span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <line x1="10" y1="14" x2="21" y2="3"></line>
                </svg>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
