import Hero from '../components/Hero';
import Navbar from '../components/Navbar';
import Features from '../components/Features';
import AboutSection from '../components/AboutSection';
import Features1 from '../components/Features1';
import PricingSection from '../components/PricingSection';
import ProjectsSection from '../components/ProjectsSection';
import TestimonialsSection from '../components/TestimonialsSection'; 
import TeamSection from '../components/TeamSection';
import StatsSection from '../components/StatsSection';
import TrustedBrands from '../components/TrustedBrands';
import BlogSection from '../components/BlogSection';
import ContactSection from '../components/ContactSection';
import CallToAction from '../components/CallToAction';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <main>
      <Hero />
      <Features />
      <AboutSection />
      <Features1 />
      <PricingSection />
      <ProjectsSection />
      <TestimonialsSection />
      <TeamSection />
      <StatsSection />
      <TrustedBrands />
      <BlogSection />
      <ContactSection />
      <CallToAction />

    </main>
  );
}