"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import Image from "next/image";

/**
 * BeforeAfterSlider - Reusable Before & After Transition Frame with Smooth Slide Animation
 *
 * @param {string} beforeImage - URL of the "before" image
 * @param {string} afterImage - URL of the "after" image
 * @param {string} [beforeAlt="Before transformation"] - Alt text for before image
 * @param {string} [afterAlt="After transformation"] - Alt text for after image
 * @param {string} [variant="default"] - 'homepage' | 'project' | 'default'
 * @param {string} [initialState="after"] - Initial state: 'after' | 'before'
 * @param {boolean} [showToggle=true] - Whether to render the pill toggle buttons
 * @param {string} [className=""] - Extra CSS class for the section/container
 * @param {string} [frameClassName=""] - Extra CSS class for the image frame
 * @param {boolean} [priority=false] - Whether images have high loading priority
 * @param {function} [onStateChange] - Optional callback when state changes
 */
export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeAlt = "Before transformation",
  afterAlt = "After transformation",
  variant = "default",
  initialState = "after",
  showToggle = true,
  className = "",
  frameClassName = "",
  priority = false,
  onStateChange,
}) {
  // sliderPos: 0 = 100% After, 100 = 100% Before
  const [sliderPos, setSliderPos] = useState(initialState === "before" ? 100 : 0);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef(null);

  const activeState = sliderPos > 50 ? "before" : "after";

  const handleToggle = (state) => {
    const targetPos = state === "before" ? 100 : 0;
    setSliderPos(targetPos);
    if (onStateChange) onStateChange(state);
  };

  const updatePosFromEvent = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(pct);
  }, []);

  const handlePointerDown = (e) => {
    // Only drag with primary mouse button or touch
    if (e.button !== undefined && e.button !== 0) return;
    setIsDragging(true);
    updatePosFromEvent(e.clientX);
    if (e.currentTarget.setPointerCapture) {
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch (_) {}
    }
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    updatePosFromEvent(e.clientX);
  };

  const handlePointerUp = (e) => {
    if (!isDragging) return;
    setIsDragging(false);
    if (e.currentTarget.releasePointerCapture) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch (_) {}
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setSliderPos((prev) => Math.max(0, prev - 10));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setSliderPos((prev) => Math.min(100, prev + 10));
    } else if (e.key === "Home") {
      e.preventDefault();
      setSliderPos(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setSliderPos(100);
    }
  };

  // Determine container and frame class names based on variant
  const isHomepage = variant === "homepage";
  const isProject = variant === "project";

  return (
    <div className={`ba-slider-component ${className}`}>
      {/* 1. Optional Toggle Switch */}
      {showToggle && (
        <div className="ba-slider-toggle-wrap">
          {isHomepage ? (
            /* Homepage Pill Switch */
            <div
              className={`figma-toggle-switch ${activeState === "after" ? "after-active" : ""}`}
              onClick={() => handleToggle(activeState === "before" ? "after" : "before")}
              id="figma-toggle-switch"
              role="group"
              aria-label="Before and After view switch"
            >
              <div className="figma-toggle-indicator" aria-hidden="true"></div>
              <button
                type="button"
                className="figma-toggle-btn btn-before"
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggle("before");
                }}
                aria-pressed={activeState === "before"}
              >
                Before
              </button>
              <button
                type="button"
                className="figma-toggle-btn btn-after"
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggle("after");
                }}
                aria-pressed={activeState === "after"}
              >
                After
              </button>
            </div>
          ) : (
            /* Project Subpage Pill Switch */
            <div className="pdetail-ba-toggle" role="tablist" aria-label="Before and After tabs">
              <button
                type="button"
                role="tab"
                aria-selected={activeState === "before"}
                className={`pdetail-ba-btn ${activeState === "before" ? "active" : ""}`}
                onClick={() => handleToggle("before")}
              >
                Before
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeState === "after"}
                className={`pdetail-ba-btn ${activeState === "after" ? "active" : ""}`}
                onClick={() => handleToggle("after")}
              >
                After
              </button>
            </div>
          )}
        </div>
      )}

      {/* 2. Interactive Before / After Sliding Frame */}
      <div
        ref={containerRef}
        className={`ba-slider-frame ${isHomepage ? "figma-trans-display" : isProject ? "pdetail-ba-img-wrap" : ""} ${frameClassName} ${isDragging ? "is-dragging" : ""}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="slider"
        aria-label="Before and after transformation slider"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(sliderPos)}
        aria-valuetext={activeState === "before" ? "Showing Before transformation" : "Showing After completed interior"}
      >
        {/* Layer 1: Base (After Image) */}
        <div className="ba-slider-layer ba-slider-layer-after" aria-hidden={activeState === "before" && sliderPos === 100}>
          <Image
            src={afterImage}
            alt={afterAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 95vw, 1255px"
            priority={priority}
            style={{ objectFit: "cover" }}
            draggable={false}
          />
        </div>

        {/* Layer 2: Clipped Overlay (Before Image) with Smooth Slide Transition */}
        <div
          className="ba-slider-layer ba-slider-layer-before"
          style={{
            clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
            WebkitClipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
            transition: isDragging ? "none" : "clip-path 0.65s cubic-bezier(0.25, 1, 0.5, 1), -webkit-clip-path 0.65s cubic-bezier(0.25, 1, 0.5, 1)",
          }}
          aria-hidden={activeState === "after" && sliderPos === 0}
        >
          <Image
            src={beforeImage}
            alt={beforeAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 95vw, 1255px"
            priority={priority}
            style={{ objectFit: "cover" }}
            draggable={false}
          />
        </div>

        {/* Layer 3: Sliding Divider Bar and Circular Handle */}
        <div
          className={`ba-slider-divider ${sliderPos === 0 || sliderPos === 100 ? "at-edge" : ""}`}
          style={{
            left: `${sliderPos}%`,
            transition: isDragging ? "none" : "left 0.65s cubic-bezier(0.25, 1, 0.5, 1)",
          }}
          aria-hidden="true"
        >
          {/* Vertical Divider Line */}
          <div className="ba-slider-line" />

          {/* Luxury Circular Handle with Drag Arrows */}
          <div className="ba-slider-handle">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#522504"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="ba-handle-arrows"
            >
              <polyline points="8 7 3 12 8 17"></polyline>
              <polyline points="16 7 21 12 16 17"></polyline>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
