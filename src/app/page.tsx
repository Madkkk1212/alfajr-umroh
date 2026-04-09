import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBadges from "@/components/TrustBadges";
import Packages from "@/components/Packages";
import WhyUs from "@/components/WhyUs";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import DepartureSchedule from "@/components/DepartureSchedule";
import StrongCTA from "@/components/StrongCTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-white">
      <Navbar />
      <Hero />
      <TrustBadges />
      <Packages />
      <WhyUs />
      <Gallery />
      <Testimonials />
      <FAQ />
      <DepartureSchedule />
      <StrongCTA />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
