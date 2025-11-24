import React from 'react';
import { ArrowDown } from 'lucide-react';

interface HeroProps {
  scrollToSection: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ scrollToSection }) => {
  return (
    <section 
      id="hero" 
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&q=80&w=2000" 
          alt="Vintage Floral Background" 
          className="w-full h-full object-cover object-center brightness-[0.85]"
        />
        <div className="absolute inset-0 bg-black/20 mix-blend-overlay"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-in-up">
        <h2 className="text-white font-sans text-sm md:text-base tracking-[0.3em] uppercase mb-4 opacity-90">
          Dallas, Texas
        </h2>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 leading-tight drop-shadow-md">
          <span className="italic block mb-2">Artistry</span> in Bloom
        </h1>
        <p className="text-white/90 font-sans text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed">
          Curating timeless floral experiences with a vintage soul. From daily gestures to grand celebrations.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => scrollToSection('services')}
            className="px-8 py-3 bg-vintage-cream text-vintage-dark font-sans uppercase tracking-widest text-xs hover:bg-white transition-colors duration-300 shadow-lg"
          >
            Explore Services
          </button>
          <button 
            onClick={() => scrollToSection('assistant')}
            className="px-8 py-3 bg-vintage-green/90 text-white font-sans uppercase tracking-widest text-xs hover:bg-vintage-green transition-colors duration-300 shadow-lg border border-transparent backdrop-blur-sm"
          >
            Ask Floral AI
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer" onClick={() => scrollToSection('services')}>
        <ArrowDown className="text-white/70 h-8 w-8" />
      </div>
    </section>
  );
};
