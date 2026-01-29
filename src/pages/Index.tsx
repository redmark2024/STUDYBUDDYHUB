import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import HowItWorks from "@/components/HowItWorks";
import Disclaimer from "@/components/Disclaimer";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <div className="w-full">
      <Header />
      <Hero />
      <Services />
      <HowItWorks />
      <Disclaimer />
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
