import { servicesData, servicesList } from "./data/servicesData";
import ServicesClient from "./ServicesClient";

export const metadata = {
  title: "Interior Design Services & Spaces | Hiliving Interiors Bangalore",
  description:
    "Explore Hiliving Interiors' bespoke design services across 12 signature living spaces: Living Room, Kitchen, Bedroom, TV Unit, Dining Room, Pooja Room, Bathroom, Vanity Unit, Workspace, Study Room, False Ceiling, and Wardrobe.",
};

export default function ServicesIndexPage() {
  return <ServicesClient servicesList={servicesList} servicesData={servicesData} />;
}
