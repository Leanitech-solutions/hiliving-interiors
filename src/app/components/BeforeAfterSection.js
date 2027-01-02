"use client";

import BeforeAfterSlider from "./common/BeforeAfterSlider";

export default function BeforeAfterSection() {
  return (
    <section className="figma-transformation-section" id="transformation">
      <div className="figma-transformation-inner">
        <div className="figma-transformation-header">
          <h2 className="figma-transformation-title">
            Transforming Empty Spaces Into Timeless Living
          </h2>

          <p className="figma-transformation-sub">
            From an empty canvas to a thoughtfully designed home, we transform
            spaces with purposeful layouts, elegant details, and a timeless design
            language.
          </p>
        </div>

        {/* Common Slide Animated Transition Component */}
        <BeforeAfterSlider
          beforeImage="https://res.cloudinary.com/g0vjdx0h/image/upload/v1798790008/hiliving/images/figma/-FpmLvNHADXIVh5rUIo3xn8xc9E8GV9HMOdPKArdVWkgzD4LBVCk15pPQrMenQbccfVt8TMONcWyZiaGIlBNsMBJZKXGVFz3Z8OW_XbN7xt9Q_146S95c-ZNRHeTbbxHrnFnx8qDR78EU2WXjmDfu25tu_ci73qy-ywhYkvjNpPVnXpzujCmoFNecsEGZGRR.jpg"
          afterImage="https://res.cloudinary.com/g0vjdx0h/image/upload/v1798790035/hiliving/images/figma/transformation-img.png"
          beforeAlt="Before Raw Shell - Transforming Empty Spaces"
          afterAlt="After Handover - Timeless Living Interior"
          variant="homepage"
          initialState="after"
          priority
        />
      </div>
    </section>
  );
}
