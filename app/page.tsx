import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ServicesSection from "@/components/ServicesSection";
import Team from "@/components/Team";
import AboutSection from "@/components/AboutSection";
import WorksSection from "@/components/WorksSection";
import Testimonials from "@/components/Testimonials";
import CompanySection from "@/components/CompanySection";
import BranchesSection from "@/components/BranchesSection";
import HomeBlogSection from "@/components/HomeBlogSection";
import ContactSection from "@/components/ContactSection";
import MapSection from "@/components/MapSection";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <main id="main-content">
      <Hero />
      <ServicesSection />
      <Team />
      <AboutSection />
      <WorksSection />
      <Testimonials />
      <CompanySection />
      <BranchesSection />
      <HomeBlogSection />
      <ContactSection />
      <MapSection />
    </main>
  );
}