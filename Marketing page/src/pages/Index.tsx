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
import Navbar from "@/components/Navbar";
import BackToTop from "@/components/BackToTop";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <section id="home"><Hero /></section>
      <section id="how-it-works"><HowItWorks /></section>
      <section id="features"><Features /></section>
      <section id="why-choose-us"><WhyChooseUs /></section>
      <section id="partners"><Partners /></section>
      <section id="tow-truck"><TowTruckSection /></section>
      <section id="app-preview"><AppPreview /></section>
      <section id="faq"><FAQ /></section>
      <section id="testimonials"><Testimonials /></section>
      <section id="team"><Team /></section>
      <section id="contact"><Contact /></section>
      <Footer />
      <BackToTop />
    </div>
  );
};

export default Index;
