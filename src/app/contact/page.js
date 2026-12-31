import ContactClient from "./ContactClient";

export const metadata = {
  title: "Contact Us | Book a Free Interior Consultation | HiLiving Interiors Bangalore",
  description:
    "Get in touch with HiLiving Interiors in J.P. Nagar, Bangalore. Call, WhatsApp, email, or request a callback for a free residential interior design consultation.",
  openGraph: {
    title: "Contact HiLiving Interiors Bangalore",
    description:
      "Speak directly with our interior design team via phone, WhatsApp, or callback form to plan your home interiors.",
    type: "website",
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
