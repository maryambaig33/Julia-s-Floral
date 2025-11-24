import React from 'react';
import { SERVICES } from '../constants';

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-vintage-cream">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-sm font-sans font-bold tracking-[0.2em] text-vintage-gold uppercase mb-3">What We Offer</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-vintage-dark">Floral Services</h3>
          <div className="w-24 h-1 bg-vintage-green mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service) => (
            <div key={service.id} className="group cursor-pointer">
              <div className="relative overflow-hidden mb-6 h-96">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-vintage-dark/20 group-hover:bg-vintage-dark/10 transition-colors duration-300"></div>
                <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out">
                   <p className="text-vintage-green font-serif text-lg italic">Starting at {service.priceStart}</p>
                </div>
              </div>
              <h4 className="text-2xl font-serif text-vintage-dark mb-2 group-hover:text-vintage-rose transition-colors">{service.title}</h4>
              <p className="text-stone-600 font-sans font-light leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
