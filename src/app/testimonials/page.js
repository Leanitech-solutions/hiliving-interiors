import { getGoogleReviews } from "./getGoogleReviews";
import TestimonialsClient from "./TestimonialsClient";

export const metadata = {
  title: "Client Testimonials & Google Reviews (4.9★) | HiLiving Interiors Bangalore",
  description:
    "Read verified Google Reviews and watch homeowner video testimonials sharing their experience with HiLiving Interiors across Bangalore.",
  openGraph: {
    title: "Client Testimonials & Reviews | HiLiving Interiors",
    description:
      "Rated 4.9★ across 900+ projects. Hear directly from homeowners in Bangalore about their interior design journey with HiLiving Interiors.",
    type: "website",
  },
};

export default function TestimonialsPage() {
  const googleReviews = getGoogleReviews();
  return <TestimonialsClient googleReviews={googleReviews} />;
}
