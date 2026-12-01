import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ServicesSection from "@/components/ServicesSection";
import Team from "@/components/Team";
import AboutSection from "@/components/AboutSection";
import WorksSection from "@/components/WorksSection";
import Testimonials from "@/components/Testimonials";
import CompanySection from "@/components/CompanySection";
import HomeBlogSection from "@/components/HomeBlogSection";
import ContactSection from "@/components/ContactSection";
import MapSection from "@/components/MapSection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <ServicesSection />
        <Team />
        <AboutSection />
        <WorksSection />
        <Testimonials />
        <CompanySection />
        <HomeBlogSection />
        <ContactSection />
        <MapSection />
      </main>
    </>
  );
}