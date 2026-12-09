"use client";

import Image from "next/image";
import Link from "next/link";

export default function ServiceHero({ service }) {
  if (!service) return null;

  return (
    <section className="service-hero-section">
      <div className="service-hero-banner">
        <Image
          src={service.heroBg}
          alt={service.heroTitle}
          fill
          priority
          sizes="100vw"
          className="service-hero-bg-img"
          style={{ objectFit: "cover" }}
        />
        <div className="service-hero-overlay" />

        <div className="service-hero-inner">
          {/* Breadcrumbs */}
          <nav className="service-breadcrumb" aria-label="Breadcrumb">
            <Link href="/" className="service-breadcrumb-link">
              Home
            </Link>
            <span className="service-breadcrumb-sep">&gt;</span>
            <Link href="/services" className="service-breadcrumb-link">
              Services
            </Link>
            <span className="service-breadcrumb-sep">&gt;</span>
            <span className="service-breadcrumb-current">{service.heroTag}</span>
          </nav>

          {/* Title and Tag */}
          <div className="service-hero-content">
            <span className="service-hero-badge">{service.heroTag}</span>
            <h1 className="service-hero-title">{service.heroTitle}</h1>
            <p className="service-hero-desc">{service.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
