import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/landing/Hero";
import ChoiceCards from "@/components/landing/ChoiceCards";
import ProcessSection from "@/components/landing/ProcessSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <ChoiceCards />
      <ProcessSection />
      <Footer />
    </>
  );
}