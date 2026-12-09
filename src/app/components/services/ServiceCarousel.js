"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";

export default function ServiceCarousel({ images, title }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const total = images ? images.length : 0;

  const nextSlide = useCallback(() => {
    if (total <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prevSlide = useCallback(() => {
    if (total <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goToSlide = (idx) => {
    setCurrentIndex(idx);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    const threshold = 50;
    if (diff > threshold) {
      nextSlide();
    } else if (diff < -threshold) {
      prevSlide();
    }
  };

  if (!images || images.length === 0) return null;

  return (
    <div
      className="service-carousel-wrap"
      role="region"
      aria-roledescription="carousel"
      aria-label={`${title} image showcase`}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* 1. Track */}
      <div
        className="service-carousel-track"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {images.map((imgSrc, idx) => (
          <div
            key={idx}
            className="service-carousel-slide"
            role="group"
            aria-roledescription="slide"
            aria-label={`${idx + 1} of ${total}`}
          >
            <Image
              src={imgSrc}
              alt={`${title} view ${idx + 1}`}
              width={1090}
              height={600}
              className="service-carousel-img"
              sizes="(max-width: 1200px) 100vw, 1090px"
              priority={idx === 0}
            />
          </div>
        ))}
      </div>

      {/* 2. Slide Counter Badge */}
      <div className="service-carousel-counter" aria-live="polite">
        <span>0{currentIndex + 1}</span>
        <span className="counter-sep">/</span>
        <span>0{total}</span>
      </div>

      {/* 3. Navigation Arrows */}
      {total > 1 && (
        <>
          <button
            type="button"
            className="service-carousel-arrow prev"
            onClick={prevSlide}
            aria-label="Previous slide"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button
            type="button"
            className="service-carousel-arrow next"
            onClick={nextSlide}
            aria-label="Next slide"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </>
      )}

      {/* 4. Dots Indicators */}
      {total > 1 && (
        <div className="service-carousel-dots">
          {images.map((_, idx) => (
            <button
              key={idx}
              type="button"
              className={`service-carousel-dot ${idx === currentIndex ? "active" : ""}`}
              onClick={() => goToSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              aria-current={idx === currentIndex ? "true" : undefined}
            />
          ))}
        </div>
      )}
    </div>
  );
}
