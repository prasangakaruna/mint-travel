import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Destinations from "@/components/Destinations";
import WhyChoose from "@/components/WhyChoose";
import TourPackages from "@/components/TourPackages";
import FlightsSection from "@/components/FlightsSection";
import CarRentalSection from "@/components/CarRentalSection";
import SafariCards from "@/components/SafariCards";
import HowItWorks from "@/components/HowItWorks";
import Testimonial from "@/components/Testimonial";
import ParallaxGallery from "@/components/ParallaxGallery";
import ContactCTA from "@/components/ContactCTA";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <TourPackages />
      <FlightsSection />
      <CarRentalSection />
      <Destinations />
      <WhyChoose />
      <SafariCards />
      <HowItWorks />
      <Testimonial />
      <ParallaxGallery />
      <ContactCTA />
      <Newsletter />
      <Footer />
      <ScrollToTop />
    </main>
  );
}
