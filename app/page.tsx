import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { RatingStrip } from "./components/RatingStrip";
import { Services } from "./components/Services";
import { Standards } from "./components/Standards";
import { Process } from "./components/Process";
import { Testimonials } from "./components/Testimonials";
import { Heritage } from "./components/Heritage";
import { ServiceArea } from "./components/ServiceArea";
import { FAQ } from "./components/FAQ";
import { Visit } from "./components/Visit";
import { Footer } from "./components/Footer";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutomotiveBusiness",
  name: "East Sacto Auto Services",
  description:
    "Family-owned auto repair and BAR-certified Smog Check station in East Sacramento. Owned by Nhon and Diana Quach. Honest diagnostics, written estimates, fair pricing.",
  telephone: "(916) 454-4211",
  address: {
    "@type": "PostalAddress",
    streetAddress: "810 57th St",
    addressLocality: "Sacramento",
    addressRegion: "CA",
    postalCode: "95819",
    addressCountry: "US",
  },
  founder: ["Nhon Quach", "Diana Quach"],
  foundingDate: "2003",
  openingHours: "Mo-Fr 08:00-17:30",
  priceRange: "$$",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.6",
    reviewCount: "113",
  },
  areaServed: [
    "East Sacramento",
    "Tahoe Park",
    "Elmhurst",
    "Midtown Sacramento",
    "Greater Sacramento metro",
  ],
  hasCredential:
    "BAR (Bureau of Automotive Repair) license #234742; Smog Check Certified Station",
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main className="flex-1">
        <Hero />
        <RatingStrip />
        <Services />
        <Standards />
        <Process />
        <Heritage />
        <Testimonials />
        <ServiceArea />
        <FAQ />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
