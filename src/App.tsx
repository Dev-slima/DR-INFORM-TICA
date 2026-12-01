import { useState } from 'react';
import AINeuralBackground from '@/components/AINeuralBackground';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Showcase from '@/components/Showcase';
import Differentials from '@/components/Differentials';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';

export default function App() {
  const [aiPaused, setAiPaused] = useState(false);

  return (
    <div className="relative min-h-screen bg-graphite-950 text-graphite-100 overflow-x-hidden">
      <AINeuralBackground paused={aiPaused} />
      <div className="relative z-10">
        <Header aiPaused={aiPaused} onToggleAi={() => setAiPaused((prev) => !prev)} />
        <main>
          <Hero />
          <Services />
          <Showcase />
          <Differentials />
          <Testimonials />
        </main>
        <Footer />
      </div>
      <FloatingWhatsApp />
    </div>
  );
}
