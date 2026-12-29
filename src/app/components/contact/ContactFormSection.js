"use client";

import { useState } from "react";

const WEB3FORMS_ACCESS_KEY = "269be4bd-9d49-4bb5-95e6-be7a63edc960";

const INITIAL_STATE = {
  name: "",
  phone: "",
  email: "",
  location: "",
  propertyType: "",
  serviceRequired: "",
  budget: "",
  preferredDate: "",
  preferredTime: "",
  message: "",
  consent: false,
  botcheck: "",
};

const PROPERTY_TYPES = [
  "Apartment",
  "Villa",
  "Independent House",
  "Commercial Space",
];

const SERVICES = [
  "Full Home Interior",
  "Modular Kitchen",
  "Living Room",
  "Bedroom & Wardrobes",
  "Bathroom / Vanity Unit",
  "Pooja Unit / Study Room",
  "Renovation",
];

const BUDGET_RANGES = [
  "Under ₹5 Lakhs",
  "₹5 – ₹10 Lakhs",
  "₹10 – ₹20 Lakhs",
  "₹20 Lakhs+",
];

const TIME_SLOTS = [
  "10:00 AM – 12:00 PM",
  "12:00 PM – 3:00 PM",
  "3:00 PM – 5:30 PM",
  "5:30 PM – 7:00 PM",
];

export default function ContactFormSection() {
  const [formData, setFormData] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submittedName, setSubmittedName] = useState("");

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = "Please enter your full name.";
    }
    const digits = formData.phone.replace(/\D/g, "");
    if (digits.length < 10) {
      nextErrors.phone = "Please enter a valid 10-digit mobile number.";
    }
    if (formData.email.trim()) {
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim());
      if (!emailOk) {
        nextErrors.email = "Please enter a valid email address.";
      }
    }
    if (!formData.location.trim()) {
      nextErrors.location = "Please enter your project locality or area.";
    }
    if (!formData.consent) {
      nextErrors.consent =
        "Please confirm consent so our team can contact you regarding your enquiry.";
    }
    return nextErrors;
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (formData.botcheck) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Contact Callback Request - ${formData.name.trim()}`,
          from_name: "HiLiving Interiors Contact Page",
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim() || "Not provided",
          project_location: formData.location.trim(),
          property_type: formData.propertyType || "Not specified",
          service_required: formData.serviceRequired || "Not specified",
          approximate_budget: formData.budget || "Not specified",
          preferred_visit_date: formData.preferredDate || "Flexible",
          preferred_visit_time: formData.preferredTime || "Flexible",
          message: formData.message.trim() || "Not specified",
          botcheck: false,
        }),
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to send your request right now. Please try again."
        );
      }

      setSubmittedName(formData.name.trim());
      setFormData(INITIAL_STATE);
      setErrors({});
    } catch (err) {
      setSubmitError(err?.message || "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="contact-form-section" id="contact-form">
      <div className="contact-form-container">
        <div className="contact-form-header">
          <span className="contact-form-eyebrow">REQUEST A CALLBACK</span>
          <h2 className="contact-form-title">Tell Us About Your Interior Project</h2>
          <p className="contact-form-subtitle">
            Share a few details below and our Bangalore design team will call you
            back to schedule a free consultation or site visit.
          </p>
        </div>

        {submittedName ? (
          <div className="contact-form-success" role="status" aria-live="polite">
            <div className="contact-form-success-badge" aria-hidden="true">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h3 className="contact-form-success-title">
              Callback Request Received!
            </h3>
            <p className="contact-form-success-desc">
              Thank you, <strong>{submittedName}</strong>. Our interior design team
              has received your details and will contact you shortly.
            </p>
            <button
              type="button"
              className="contact-form-submit-btn"
              onClick={() => setSubmittedName("")}
              style={{ maxWidth: "240px", margin: "0 auto" }}
            >
              Send Another Enquiry
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="contact-form-card" noValidate>
            {/* Honeypot spam protection */}
            <input
              type="checkbox"
              name="botcheck"
              checked={Boolean(formData.botcheck)}
              onChange={(e) => handleChange("botcheck", e.target.checked ? "1" : "")}
              tabIndex={-1}
              autoComplete="off"
              style={{ position: "absolute", left: "-9999px", opacity: 0 }}
              aria-hidden="true"
            />

            <div className="contact-form-grid">
              <div className="contact-field">
                <label htmlFor="cf-name" className="contact-field-label">
                  Full Name <span className="contact-req">*</span>
                </label>
                <input
                  id="cf-name"
                  type="text"
                  required
                  placeholder="Enter your full name"
                  className={`contact-field-input${errors.name ? " has-error" : ""}`}
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                />
                {errors.name && <span className="contact-field-err">{errors.name}</span>}
              </div>

              <div className="contact-field">
                <label htmlFor="cf-phone" className="contact-field-label">
                  Mobile Number <span className="contact-req">*</span>
                </label>
                <input
                  id="cf-phone"
                  type="tel"
                  required
                  placeholder="e.g. +91 98447 77145"
                  className={`contact-field-input${errors.phone ? " has-error" : ""}`}
                  value={formData.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                />
                {errors.phone && <span className="contact-field-err">{errors.phone}</span>}
              </div>

              <div className="contact-field">
                <label htmlFor="cf-email" className="contact-field-label">
                  Email <span className="contact-opt">(Optional)</span>
                </label>
                <input
                  id="cf-email"
                  type="email"
                  placeholder="you@example.com"
                  className={`contact-field-input${errors.email ? " has-error" : ""}`}
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                />
                {errors.email && <span className="contact-field-err">{errors.email}</span>}
              </div>

              <div className="contact-field">
                <label htmlFor="cf-location" className="contact-field-label">
                  Project Location / Area <span className="contact-req">*</span>
                </label>
                <input
                  id="cf-location"
                  type="text"
                  required
                  placeholder="e.g. JP Nagar, Whitefield, Indiranagar"
                  className={`contact-field-input${errors.location ? " has-error" : ""}`}
                  value={formData.location}
                  onChange={(e) => handleChange("location", e.target.value)}
                />
                {errors.location && (
                  <span className="contact-field-err">{errors.location}</span>
                )}
              </div>

              <div className="contact-field">
                <label htmlFor="cf-property" className="contact-field-label">
                  Property Type
                </label>
                <select
                  id="cf-property"
                  className="contact-field-input"
                  value={formData.propertyType}
                  onChange={(e) => handleChange("propertyType", e.target.value)}
                >
                  <option value="">Select property type</option>
                  {PROPERTY_TYPES.map((pt) => (
                    <option key={pt} value={pt}>
                      {pt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="contact-field">
                <label htmlFor="cf-service" className="contact-field-label">
                  Service Required
                </label>
                <select
                  id="cf-service"
                  className="contact-field-input"
                  value={formData.serviceRequired}
                  onChange={(e) => handleChange("serviceRequired", e.target.value)}
                >
                  <option value="">Select service</option>
                  {SERVICES.map((srv) => (
                    <option key={srv} value={srv}>
                      {srv}
                    </option>
                  ))}
                </select>
              </div>

              <div className="contact-field">
                <label htmlFor="cf-budget" className="contact-field-label">
                  Approximate Budget <span className="contact-opt">(Optional)</span>
                </label>
                <select
                  id="cf-budget"
                  className="contact-field-input"
                  value={formData.budget}
                  onChange={(e) => handleChange("budget", e.target.value)}
                >
                  <option value="">Select approximate budget</option>
                  {BUDGET_RANGES.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div className="contact-field-pair">
                <div className="contact-field">
                  <label htmlFor="cf-date" className="contact-field-label">
                    Preferred Visit Date <span className="contact-opt">(Optional)</span>
                  </label>
                  <input
                    id="cf-date"
                    type="date"
                    className="contact-field-input"
                    value={formData.preferredDate}
                    onChange={(e) => handleChange("preferredDate", e.target.value)}
                  />
                </div>
                <div className="contact-field">
                  <label htmlFor="cf-time" className="contact-field-label">
                    Preferred Time
                  </label>
                  <select
                    id="cf-time"
                    className="contact-field-input"
                    value={formData.preferredTime}
                    onChange={(e) => handleChange("preferredTime", e.target.value)}
                  >
                    <option value="">Any time</option>
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="contact-field" style={{ marginTop: "18px" }}>
              <label htmlFor="cf-message" className="contact-field-label">
                Message
              </label>
              <textarea
                id="cf-message"
                rows={4}
                placeholder="Share your floor plan, requirements, or questions..."
                className="contact-field-input contact-field-textarea"
                value={formData.message}
                onChange={(e) => handleChange("message", e.target.value)}
              />
            </div>

            <div className="contact-consent-row">
              <label className="contact-consent-label">
                <input
                  type="checkbox"
                  checked={formData.consent}
                  onChange={(e) => handleChange("consent", e.target.checked)}
                />
                <span>
                  I agree to let HiLiving Interiors contact me via phone, WhatsApp,
                  or email regarding this enquiry. Your information is kept private
                  and never shared with third parties.
                </span>
              </label>
              {errors.consent && (
                <span className="contact-field-err">{errors.consent}</span>
              )}
            </div>

            {submitError && (
              <p className="contact-form-alert" role="alert">
                {submitError}
              </p>
            )}

            <button
              type="submit"
              className="contact-form-submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending Request..." : "Request a Callback"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
