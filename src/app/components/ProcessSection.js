"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";

export default function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartXRef = useRef(null);

  const steps = [
    {
      num: 1,
      title: "Initial Consultation",
      desc: "We begin by understanding your vision, lifestyle, budget, and design goals to create a personalized interior solution.",
      img: "https://res.cloudinary.com/g0vjdx0h/image/upload/v1798790021/hiliving/images/figma/process-img/1.png",
    },
    {
      num: 2,
      title: "Site Analysis",
      desc: "We assess the layout, lighting, dimensions, and architectural details to create functional and aesthetically balanced spaces.",
      img: "https://res.cloudinary.com/g0vjdx0h/image/upload/v1798790022/hiliving/images/figma/process-img/2.png",
    },
    {
      num: 3,
      title: "Concept Development",
      desc: "We transform your ideas into personalized design concepts with curated mood boards, color palettes, and layout plans.",
      img: "https://res.cloudinary.com/g0vjdx0h/image/upload/v1798790021/hiliving/images/figma/process-img/3.png",
    },
    {
      num: 4,
      title: "Space & Layout Design",
      desc: "We create practical layouts that maximize space, ensure smooth movement, and balance functionality with aesthetics.",
      img: "https://res.cloudinary.com/g0vjdx0h/image/upload/v1798790022/hiliving/images/figma/process-img/4.png",
    },
    {
      num: 5,
      title: "Material & Finish Selection",
      desc: "We choose premium materials, finishes, and furnishings that enhance the design while ensuring quality and durability.",
      img: "https://res.cloudinary.com/g0vjdx0h/image/upload/v1798790022/hiliving/images/figma/process-img/5.png",
    },
    {
      num: 6,
      title: "Project Execution",
      desc: "Our experienced team manages execution, coordinating with contractors and vendors to ensure quality workmanship and timely delivery.",
      img: "https://res.cloudinary.com/g0vjdx0h/image/upload/v1798790022/hiliving/images/figma/process-img/6.png",
    },
  ];

  const totalSteps = steps.length;

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev < totalSteps - 1 ? prev + 1 : 0));
    }, 5000);
    return () => clearInterval(timer);
  }, [activeStep, isPaused, totalSteps]);

  const handlePointerEnter = (e) => {
    if (e.pointerType === "mouse") {
      setIsPaused(true);
    }
  };

  const handlePointerLeave = (e) => {
    if (e.pointerType === "mouse") {
      setIsPaused(false);
    }
  };

  const handlePrev = () => {
    setActiveStep((prev) => (prev > 0 ? prev - 1 : steps.length - 1));
  };

  const handleNext = () => {
    setActiveStep((prev) => (prev < steps.length - 1 ? prev + 1 : 0));
  };

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diffX = touchStartXRef.current - touchEndX;
    if (diffX > 45) {
      handleNext();
    } else if (diffX < -45) {
      handlePrev();
    }
    touchStartXRef.current = null;
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowLeft") {
      handlePrev();
    } else if (e.key === "ArrowRight") {
      handleNext();
    }
  };

  return (
    <section className="figma-process-section" id="process">
      <div className="content-container">
        <h2 className="figma-section-title">Our Design Approach and Process</h2>

        <p className="figma-section-subtitle">
          We follow a thoughtful six-step process that takes your ideas from
          initial consultation to a beautifully finished space.
        </p>
      </div>

      {/* 6-Step Stepper Bar with Animated Numbers & Connecting Progress Lines */}
      <div
        className="figma-process-stepper-wrap"
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
      >
        <div
          className="figma-process-stepper"
          role="tablist"
          aria-label="Design process steps"
        >
          {steps.map((s, idx) => {
            const isActive = activeStep === idx;
            const isCompleted = idx < activeStep;
            return (
              <div
                key={idx}
                className={`figma-stepper-item ${
                  idx === steps.length - 1 ? "figma-stepper-item-last" : ""
                }`}
              >
                <button
                  type="button"
                  className={`figma-step-bubble ${isActive ? "active" : ""} ${
                    isCompleted ? "completed" : ""
                  }`}
                  onClick={() => setActiveStep(idx)}
                  id={`step-bubble-${idx + 1}`}
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Step ${s.num}: ${s.title}`}
                >
                  <span className="figma-step-num">{s.num}</span>
                </button>

                {idx < steps.length - 1 && (
                  <div className="figma-step-line" aria-hidden="true">
                    <div
                      className="figma-step-line-progress"
                      style={{
                        width: idx < activeStep ? "100%" : "0%",
                      }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="content-container">
        {/* Animated Process Slider Card */}
        <div
          className="figma-process-card-display"
          onPointerEnter={handlePointerEnter}
          onPointerLeave={handlePointerLeave}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onKeyDown={handleKeyDown}
          tabIndex={0}
          aria-roledescription="carousel"
          aria-label="Design process steps slider"
        >
          <button
            type="button"
            onClick={handlePrev}
            className="figma-proc-arrow-btn figma-proc-arrow-prev"
            id="proc-prev-btn"
            aria-label="Previous step"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#522504"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="14.5 17 9.5 12 14.5 7"></polyline>
            </svg>
          </button>

          <div className="figma-proc-slider-viewport">
            <div
              className="figma-proc-slider-track"
              style={{
                transform: `translateX(-${activeStep * 100}%)`,
              }}
            >
              {steps.map((s, idx) => {
                const isActive = activeStep === idx;
                return (
                  <div
                    key={idx}
                    className={`figma-proc-slide ${isActive ? "active" : ""}`}
                    role="tabpanel"
                    aria-hidden={!isActive}
                  >
                    <div className="figma-proc-text-col">
                      <h3 className="figma-proc-title">{s.title}</h3>
                      <p className="figma-proc-desc">{s.desc}</p>
                    </div>

                    <div className="figma-proc-img-col">
                      <div className="figma-proc-img-frame">
                        <Image
                          src={s.img}
                          alt={s.title}
                          fill
                          sizes="(max-width: 768px) 90vw, 340px"
                          style={{ objectFit: "contain" }}
                          priority={idx === 0}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="figma-proc-arrow-btn figma-proc-arrow-next"
            id="proc-next-btn"
            aria-label="Next step"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#522504"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="9.5 7 14.5 12 9.5 17"></polyline>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
