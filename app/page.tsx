import ConceptSection from "@/components/ConceptSection";
import EmailCapture from "@/components/EmailCapture";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import HowItWorks from "@/components/HowItWorks";
import StickyCTA from "@/components/StickyCTA";

export default function Home() {
  return (
    <>
      <Header />
      <StickyCTA />

      <main>
        <HeroSection />
        <ConceptSection />
        <HowItWorks />
        <FaqSection />
        <EmailCapture />
      </main>

      <Footer />
    </>
  );
}
