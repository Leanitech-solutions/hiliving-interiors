import {
  Caveat,
  Manrope,
  Montserrat,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import NavigationLoader from "./components/NavigationLoader";
import FloatingContactButtons from "./components/FloatingContactButtons";
import ScrollToTopButton from "./components/ScrollToTopButton";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-next-heading",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-next-serif",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-next-body",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-next-num",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-next-caveat",
  display: "swap",
});

export const metadata = {
  title: "HiLiving Interiors | Luxury Home Interiors & Custom Creations in Bangalore",
  description:
    "Award-winning interior design studio in Bangalore. We specialize in bespoke residential interiors, modular kitchens, living room creations, bedroom spaces, and end-to-end execution with a 10-year warranty.",
  keywords: [
    "Interior Designer Bangalore",
    "Luxury Home Interiors",
    "Modular Kitchen Bangalore",
    "HiLiving Interiors",
    "Living Room Interior",
    "Custom Wardrobes",
    "JP Nagar Interior Designers",
    "Lavelle Road Interior Design",
  ],
  icons: {
    icon: "https://res.cloudinary.com/g0vjdx0h/image/upload/v1798790020/hiliving/images/figma/navbar-logo.png",
    shortcut: "https://res.cloudinary.com/g0vjdx0h/image/upload/v1798790020/hiliving/images/figma/navbar-logo.png",
    apple: "https://res.cloudinary.com/g0vjdx0h/image/upload/v1798790020/hiliving/images/figma/navbar-logo.png",
  },
  openGraph: {
    title: "HiLiving Interiors | Crafted for Life",
    description:
      "Crafting timeless residential interiors in Bangalore since 2010. 15+ years of experience, 900+ projects delivered.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${playfairDisplay.variable} ${manrope.variable} ${montserrat.variable} ${caveat.variable}`}
    >
      <body>
        <NavigationLoader />
        {children}
        <FloatingContactButtons />
        <ScrollToTopButton />
      </body>
    </html>
  );
}
