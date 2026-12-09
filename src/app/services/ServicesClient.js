"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import CtaBanner from "../components/CtaBanner";
import Footer from "../components/Footer";
import ConsultationModal from "../components/ConsultationModal";

export default function ServicesClient({ servicesList, servicesData }) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="site-wrap">
      <Navbar onOpenModal={() => setModalOpen(true)} />

      {/* Hero Header */}
      <section className="services-index-hero">
        <div className="services-index-hero-inner">
          <nav className="service-breadcrumb" aria-label="Breadcrumb">
            <Link href="/" className="service-breadcrumb-link">
              Home
            </Link>
            <span className="service-breadcrumb-sep">&gt;</span>
            <span className="service-breadcrumb-current">Services</span>
          </nav>
          <h1 className="services-index-title">
            Tailored Interior Services For Every Room
          </h1>
          <p className="services-index-subtitle">
            From modern modular kitchens to serene prayer rooms and luxurious walk-in wardrobes, discover our 12 signature interior spaces crafted with precision and timeless elegance.
          </p>
        </div>
      </section>

      {/* 12 Services Editorial Grid */}
      <section className="services-index-grid-section">
        <div className="services-index-grid">
          {servicesList.map((item, idx) => {
            const data = servicesData[item.slug];
            const coverImage =
              data?.styles?.[0]?.images?.[0] ||
              data?.styles?.[0]?.mainImage ||
              data?.heroBg;

            return (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="service-index-card group"
              >
                <div className="service-index-card-image-wrap">
                  <Image
                    src={coverImage}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="service-index-card-img"
                    style={{ objectFit: "cover" }}
                  />
                  <div className="service-index-card-overlay" />
                  <span className="service-index-card-num">
                    {idx < 9 ? `0${idx + 1}` : idx + 1}
                  </span>
                </div>

                <div className="service-index-card-content">
                  <h2 className="service-index-card-title">{item.title}</h2>
                  <p className="service-index-card-desc">
                    {data?.description?.slice(0, 110)}...
                  </p>
                  <span className="service-index-card-link">
                    Explore 5 {item.name} Styles &rarr;
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Ready To Design Your Dream Space (Common Component) */}
      <CtaBanner onOpenModal={() => setModalOpen(true)} />

      <Footer onOpenModal={() => setModalOpen(true)} />

      <ConsultationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
