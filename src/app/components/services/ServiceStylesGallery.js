"use client";

import Image from "next/image";
import ServiceCarousel from "./ServiceCarousel";

export default function ServiceStylesGallery({ styles, serviceName, onOpenModal }) {
  if (!styles || styles.length === 0) return null;

  return (
    <section className="service-styles-section">
      <div className="service-styles-container">
        {styles.map((style, idx) => {
          // Normalize images array: prefer style.images, fallback to [mainImage, ...sideImages]
          const imageList = style.images && style.images.length > 0
            ? style.images
            : [style.mainImage, ...(style.sideImages || [])].filter(Boolean);

          const isMultiple = imageList.length > 1;

          return (
            <article
              key={style.id || idx}
              className="service-style-block"
              id={`style-${style.id}`}
            >
              {/* 1. Style Section Header */}
              <div className="service-style-header">
                <span className="service-style-num">0{idx + 1}</span>
                <h2 className="service-style-title">{style.title}</h2>
              </div>

              {/* 2. Visual Showcase: Single Image or Interactive Carousel */}
              <div className="service-showcase-layout">
                {isMultiple ? (
                  <ServiceCarousel images={imageList} title={style.title} />
                ) : (
                  <div className="service-single-card">
                    <Image
                      src={imageList[0]}
                      alt={`${style.title} showcase`}
                      width={1090}
                      height={600}
                      className="service-main-img"
                      sizes="(max-width: 1200px) 100vw, 1090px"
                      priority={idx === 0}
                    />
                  </div>
                )}
              </div>

              {/* 3. Luxury Tagline / Quote Banner */}
              {style.quote && (
                <div className="service-quote-banner">
                  <span className="service-quote-mark open" aria-hidden="true">
                    “
                  </span>
                  <blockquote className="service-quote-text">
                    {style.quote}
                  </blockquote>
                  <span className="service-quote-mark close" aria-hidden="true">
                    ”
                  </span>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
