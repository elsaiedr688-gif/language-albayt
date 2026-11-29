import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ServicesSection from "@/components/ServicesSection";
import Team from "@/components/Team";
import AboutSection from "@/components/AboutSection";
import WorksSection from "@/components/WorksSection";
import CompanySection from "@/components/CompanySection";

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
        <CompanySection />
      </main>
    </>
  );
}