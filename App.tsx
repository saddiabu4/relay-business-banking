
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import FeatureGrid from './components/FeatureGrid';
import StepsSection from './components/StepsSection';
import Highlights from './components/Highlights';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import SecuritySection from './components/SecuritySection';
import Testimonials from './components/Testimonials';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-[#0E2F1F] selection:bg-[#C1D72E] selection:text-[#0E2F1F] scroll-smooth">
      <Navbar />
      <main>
        <section id="hero">
          <Hero />
        </section>
        <TrustBar />
        <section id="features">
          <FeatureGrid />
        </section>
        <section id="how-it-works">
          <StepsSection />
        </section>
        <Highlights />
        <section id="pricing">
          <Pricing />
        </section>
        <section id="security">
          <SecuritySection />
        </section>
        <FAQ />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
