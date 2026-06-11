import Header from "./components/Header";
import Hero from "./components/Hero";
import Problems from "./components/Problems";
import Benefits from "./components/Benefits";
import Services from "./components/Services";
import Pricing from "./components/Pricing";
import Portfolio from "./components/Portfolio";
import HowItWorks from "./components/HowItWorks";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import FAQ from "./components/FAQ";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

export default function App() {
  return (
    <div className="bg-bg-primary text-white font-sans min-h-screen selection:bg-brand-primary selection:text-white">
      {/* Persistently Fixed Responsive Navigation Header */}
      <Header />

      <main>
        {/* Core Sections conforming to designated prompt guidelines */}
        <Hero />
        <Problems />
        <Benefits />
        <Services />
        <Pricing />
        <Portfolio />
        <HowItWorks />
        <Testimonials />
        <CTA />
        <FAQ />
        <ContactForm />
      </main>

      {/* Styled Footer */}
      <Footer />

      {/* Fixed Ambient Floating WhatsApp Widget Channel */}
      <WhatsAppButton />
    </div>
  );
}

