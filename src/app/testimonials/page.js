import { getGoogleReviews } from "./getGoogleReviews";
import TestimonialsClient from "./TestimonialsClient";

export default function TestimonialsPage() {
  const googleReviews = getGoogleReviews();
  return <TestimonialsClient googleReviews={googleReviews} />;
}
