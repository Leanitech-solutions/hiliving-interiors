"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";

const videosData = [
  {
    id: "DWYvWHXkgHY",
    src: "https://res.cloudinary.com/g0vjdx0h/video/upload/v1798790155/hiliving/videos/testimonials/DWYvWHXkgHY.mp4",
    poster: "https://res.cloudinary.com/g0vjdx0h/image/upload/v1798790155/hiliving/videos/testimonials/thumb_DWYvWHXkgHY.jpg",
    title: "Dream Home Interior Experience",
    client: "Homeowner Testimonial",
    location: "Bangalore",
    tag: "Full Home Interior",
  },
  {
    id: "DTFpe2YElqS",
    src: "https://res.cloudinary.com/g0vjdx0h/video/upload/v1798790157/hiliving/videos/testimonials/DTFpe2YElqS.mp4",
    poster: "https://res.cloudinary.com/g0vjdx0h/image/upload/v1798790154/hiliving/videos/testimonials/thumb_DTFpe2YElqS.jpg",
    title: "Kids Room & Study Unit Tour",
    client: "Family Residence",
    location: "Bangalore",
    tag: "Custom Furniture",
  },
  {
    id: "DUYEsCwkgGV",
    src: "https://res.cloudinary.com/g0vjdx0h/video/upload/v1798790152/hiliving/videos/testimonials/DUYEsCwkgGV.mp4",
    poster: "https://res.cloudinary.com/g0vjdx0h/image/upload/v1798790155/hiliving/videos/testimonials/thumb_DUYEsCwkgGV.jpg",
    title: "Living & Modular Interior Journey",
    client: "Couple's Experience",
    location: "Bangalore",
    tag: "Modular Kitchen & Living",
  },
  {
    id: "DSH08d5kiR2",
    src: "https://res.cloudinary.com/g0vjdx0h/video/upload/v1798790155/hiliving/videos/testimonials/DSH08d5kiR2.mp4",
    poster: "https://res.cloudinary.com/g0vjdx0h/image/upload/v1798790154/hiliving/videos/testimonials/thumb_DSH08d5kiR2.jpg",
    title: "Garudadri Gardens Complete Tour",
    client: "Vinay Vinayak & Family",
    location: "Garudadri Gardens",
    tag: "3BHK Full Interior",
  },
  {
    id: "client-testimonial-5",
    src: "https://res.cloudinary.com/g0vjdx0h/video/upload/v1798790217/hiliving/videos/testimonials/client-testimonial-5.mp4",
    poster: "https://res.cloudinary.com/g0vjdx0h/image/upload/v1798790153/hiliving/videos/testimonials/thumb_client-testimonial-5.jpg",
    title: "Couple's Home Interior Story",
    client: "Homeowner Testimonial",
    location: "Bangalore",
    tag: "Full Home Interior",
  },
  {
    id: "DRW9N83koRd",
    src: "https://res.cloudinary.com/g0vjdx0h/video/upload/v1798790153/hiliving/videos/testimonials/DRW9N83koRd.mp4",
    poster: "https://res.cloudinary.com/g0vjdx0h/image/upload/v1798790154/hiliving/videos/testimonials/thumb_DRW9N83koRd.jpg",
    title: "Bespoke Home Transformation",
    client: "Homeowner Testimonial",
    location: "Bangalore",
    tag: "Full Home Interior",
  },
];

export default function TestimonialsExperience() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeModalVideo, setActiveModalVideo] = useState(null);
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef(null);
  const cardVideoRefs = useRef({});
  const totalSlides = videosData.length;

  // Lazy loading observer: Only enable video sources when section is near viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { rootMargin: "250px 0px", threshold: 0.05 }
    );

    const currentEl = sectionRef.current;
    if (currentEl) {
      observer.observe(currentEl);
    }

    return () => {
      if (currentEl) {
        observer.unobserve(currentEl);
      }
    };
  }, []);

  // Hover video preview playback (lazy plays only on hover)
  useEffect(() => {
    if (hoveredIdx !== null && cardVideoRefs.current[hoveredIdx]) {
      const vid = cardVideoRefs.current[hoveredIdx];
      vid.play().catch(() => {});
    } else {
      Object.values(cardVideoRefs.current).forEach((vid) => {
        if (vid && !vid.paused) {
          vid.pause();
          vid.currentTime = 0;
        }
      });
    }
  }, [hoveredIdx]);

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
        setActiveModalVideo(null);
      }
    };
    if (activeModalVideo) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeModalVideo]);

  // Window of 3 visible videos for desktop
  const visibleVideos = [0, 1, 2].map(
    (offset) => videosData[(activeSlide + offset) % totalSlides]
  );

  return (
    <section
      ref={sectionRef}
      className="testimonials-card-section"
      id="experience"
    >
      <div className="testimonials-card-wrapper">
        {/* Left Arrow Button */}
        <button
          className="testimonials-nav-arrow arrow-left"
          onClick={handlePrev}
          aria-label="Previous experience video"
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
            <h2 className="testimonials-sec-title">The HiLiving Experience</h2>
            <p className="testimonials-sec-subtitle">
              Hear directly from our clients about their experience with HiLiving.
            </p>
          </div>

          {/* 3 Video Cards Grid */}
          <div className="testimonials-video-grid">
            {visibleVideos.map((video, idx) => (
              <div
                key={`${video.id}-${idx}`}
                className={`testimonials-video-card ${
                  hoveredIdx === idx ? "is-previewing" : ""
                }`}
                tabIndex={0}
                role="button"
                aria-label={`Play ${video.title}`}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                onClick={() => setActiveModalVideo(video)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveModalVideo(video);
                  }
                }}
              >
                {/* Lazy-loaded Poster Fallback */}
                <Image
                  src={video.poster}
                  alt={video.title}
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
                  className="testimonials-video-poster"
                  style={{ objectFit: "cover" }}
                />

                {/* Lazy-loaded Video element (loads source only when section enters viewport) */}
                {isInView && (
                  <video
                    ref={(el) => (cardVideoRefs.current[idx] = el)}
                    src={video.src}
                    poster={video.poster}
                    preload="none"
                    muted
                    loop
                    playsInline
                    className="testimonials-card-inline-video"
                  />
                )}

                {/* Subtle vignette gradient */}
                <div className="testimonials-video-overlay" />

                {/* Top Badge */}
                <span className="testimonials-video-badge">{video.tag}</span>

                {/* Figma Play Icon with frosted glass bubble */}
                <div className="testimonials-video-thumb">
                  <div className="testimonials-play-icon-wrap">
                    <svg
                      width="58"
                      height="58"
                      viewBox="0 0 58 58"
                      fill="none"
                      className="testimonials-play-icon"
                    >
                      <circle
                        cx="29"
                        cy="29"
                        r="28"
                        fill="rgba(255, 255, 255, 0.88)"
                        stroke="rgba(199, 164, 100, 0.5)"
                        strokeWidth="1.5"
                      />
                      <polygon
                        points="23,18 41,29 23,40"
                        fill="#734825"
                      />
                    </svg>
                  </div>
                </div>

                {/* Bottom Video Meta */}
                <div className="testimonials-video-meta">
                  <p className="testimonials-video-client">{video.client}</p>
                  <h3 className="testimonials-video-name">{video.title}</h3>
                </div>
              </div>
            ))}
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
          aria-label="Next experience video"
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

      {/* Video Modal Player (Theater Mode for 9:16 Instagram Reels) */}
      {activeModalVideo && (
        <div
          className="testimonials-video-modal"
          role="dialog"
          aria-modal="true"
          aria-label={activeModalVideo.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setActiveModalVideo(null);
            }
          }}
        >
          <div className="testimonials-modal-container">
            {/* Modal Header */}
            <div className="testimonials-modal-header">
              <div className="testimonials-modal-title-wrap">
                <span className="testimonials-modal-tag">
                  {activeModalVideo.tag}
                </span>
                <h4 className="testimonials-modal-title">
                  {activeModalVideo.title}
                </h4>
                <p className="testimonials-modal-client">
                  {activeModalVideo.client} • {activeModalVideo.location}
                </p>
              </div>
              <button
                className="testimonials-modal-close"
                onClick={() => setActiveModalVideo(null)}
                aria-label="Close video"
                type="button"
              >
                <svg
                  width="22"
                  height="22"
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

            {/* Video Player Frame */}
            <div className="testimonials-modal-video-frame">
              <video
                src={activeModalVideo.src}
                poster={activeModalVideo.poster}
                controls
                autoPlay
                playsInline
                preload="auto"
                className="testimonials-modal-video"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
