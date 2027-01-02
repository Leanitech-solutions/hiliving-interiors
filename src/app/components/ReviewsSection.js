"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const REVIEWS = [
  {
    initials: "LV",
    name: "Lavanya V",
    subtitle: "Google Review",
    quote:
      "We had a really great experience with Hiliving Interiors. The team was super easy to work with and totally understood what we wanted. They gave us cool ideas and made sure everything turned out just right. On our housewarming day, so many guests complimented the interiors — everyone loved the look and feel of the space! Big thanks to Shashi sir and the whole team for being so helpful and friendly. The designers and workers did a neat and clean job. Our home now feels warm, stylish, and just perfect. So happy we chose Hiliving Interiors.",
  },
  {
    initials: "LK",
    name: "Lokesh M Kankolli",
    subtitle: "Google Review",
    quote:
      "I am glad that I did my flat interior with Hai Living team as during my gruha pravesha I got lot of positive replies and positive feedbacks from my friends and relatives too.The work is really commendable as accuracy, timing, finishing and costing is taken care..Team is very efficient and supportive and lot of trending designs, options, materials and suggestions were provided during selection. Special thanks to Shashi Sir, Sushma Madam, Karthick and Mani. Thank you so much for your kind support. All the best for all your future endeavors.",
  },
];

export default function ReviewsSection() {
  const [activeReview, setActiveReview] = useState(null);

  useEffect(() => {
    if (!activeReview) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveReview(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeReview]);

  return (
    <section className="figma-testimonials-section" id="testimonials">
      <div className="content-container">
        <h2 className="figma-section-title">What Our Client Say</h2>

        <p className="figma-section-subtitle">
          Discover what our clients have to say about their experience of
          creating a home with HiLiving Interiors.
        </p>

        {/* 3 Review Boxes [Figma Nodes 249:42, 250:54, 250:61] */}
        <div className="figma-reviews-row">
          {REVIEWS.map((review) => (
            <div key={review.name} className="figma-review-box">
              <div>
                <blockquote className="figma-review-quote">
                  “{review.quote}”
                </blockquote>

                <button
                  type="button"
                  className="figma-review-readmore"
                  onClick={() => setActiveReview(review)}
                >
                  Read full review
                </button>

                <div style={{ marginBottom: "16px" }}>
                  <Image
                    src="https://res.cloudinary.com/g0vjdx0h/image/upload/v1798790029/hiliving/images/figma/rating-stars.png"
                    alt="5 Stars Rating"
                    width={133}
                    height={24}
                    style={{ width: "133px", height: "auto" }}
                  />
                </div>
              </div>

              <div className="figma-review-client">
                <div className="figma-client-avatar">{review.initials}</div>
                <div>
                  <div className="figma-client-name">{review.name}</div>
                  <div className="figma-client-sub">{review.subtitle}</div>
                </div>
              </div>
            </div>
          ))}

          {/* Google Ratings Box [Node 250:61] */}
          <div className="figma-google-box">
            <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "16px" }}>
              <Image
                src="https://res.cloudinary.com/g0vjdx0h/image/upload/v1798790017/hiliving/images/figma/google-rating-logo.png"
                alt="Google Search"
                width={64}
                height={64}
                style={{ width: "54px", height: "54px", objectFit: "contain" }}
              />
              <span className="figma-google-title">
                Google Ratings
              </span>
            </div>

            <div style={{ display: "flex", alignItems: "baseline", gap: "14px", marginBottom: "10px" }}>
              <span className="figma-google-score">
                4.9
              </span>
              <span className="figma-google-projects">
                900+ Projects
              </span>
            </div>

            <div style={{ marginBottom: "20px" }}>
              <Image
                src="https://res.cloudinary.com/g0vjdx0h/image/upload/v1798790029/hiliving/images/figma/rating-stars.png"
                alt="4.9 Stars Rating"
                width={133}
                height={24}
                style={{ width: "133px", height: "auto" }}
              />
            </div>

            <Link
              href="/testimonials"
              className="figma-view-all-reviews-btn"
              id="google-view-reviews-btn"
            >
              <span>View All Reviews</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </Link>
          </div>
        </div>
      </div>

      {activeReview && (
        <div
          className="testimonials-review-modal-overlay"
          onClick={() => setActiveReview(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Full review by ${activeReview.name}`}
        >
          <div
            className="testimonials-review-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="testimonials-review-modal-header">
              <div className="testimonials-modal-author-row">
                <div className="figma-client-avatar">{activeReview.initials}</div>
                <div>
                  <div className="testimonials-review-modal-name">
                    {activeReview.name}
                  </div>
                  <div className="figma-client-sub">{activeReview.subtitle}</div>
                </div>
              </div>
              <button
                type="button"
                className="testimonials-modal-close"
                onClick={() => setActiveReview(null)}
                aria-label="Close review"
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
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            <div className="testimonials-review-modal-body">
              “{activeReview.quote}”
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
