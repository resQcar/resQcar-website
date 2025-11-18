import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Features from "@/components/Features";
import WhyChooseUs from "@/components/WhyChooseUs";
import Partners from "@/components/Partners";
import TowTruckSection from "@/components/TowTruckSection";
import AppPreview from "@/components/AppPreview";
import FAQ from "@/components/FAQ";
import Testimonials from "@/components/Testimonials";
import Team from "@/components/Team";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <HowItWorks />
      <Features />
      <WhyChooseUs />
      <Partners />
      <TowTruckSection />
      <AppPreview />
      <FAQ />
      <Testimonials />
      <Team />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
