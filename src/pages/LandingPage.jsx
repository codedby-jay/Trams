import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import ContentSection from "../components/ContentSection/ContentSection";
import OfferSection from "../components/OfferSection/OfferSection";
import Testimonials from "../components/Testimonials/Testimonials";
import Newsletter from "../components/Newsletter/Newsletter";
import Footer from "../components/Footer/Footer";

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ContentSection
          id="about"
          variant="left"
          title="Tomorrow should be better than today"
          description="We believe progress is built daily—through thoughtful design, clear communication, and teams that care about the people they serve. Let us help you shape what's next."
          imageSrc="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=600&fit=crop"
          imageAlt="Team collaborating in a meeting"
          glow
        />
        <ContentSection
          id="progress"
          variant="right"
          title="See how we can help you progress"
          description="Whether you're launching something new or refining what exists, we bring structure, creativity, and execution to move your vision forward with confidence."
          imageSrc="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=600&fit=crop"
          imageAlt="Colleagues working together on a laptop"
        />
        <OfferSection />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
