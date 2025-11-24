import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { FloralAssistant } from './components/FloralAssistant';
import { Gallery } from './components/Gallery';
import { Footer } from './components/Footer';

function App() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-vintage-cream text-vintage-dark font-sans selection:bg-vintage-rose selection:text-white">
      <Navbar scrollToSection={scrollToSection} />
      
      <main>
        <Hero scrollToSection={scrollToSection} />
        <Services />
        <FloralAssistant />
        <Gallery />
      </main>

      <Footer />
    </div>
  );
}

export default App;
