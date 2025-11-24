import React from 'react';
import { GALLERY_IMAGES } from '../constants';

export const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-stone-200 pb-8">
          <div>
             <h2 className="text-sm font-sans font-bold tracking-[0.2em] text-vintage-gold uppercase mb-3">Portfolio</h2>
             <h3 className="text-4xl md:text-5xl font-serif text-vintage-dark">Selected Works</h3>
          </div>
          <div className="hidden md:block">
            <p className="text-stone-500 font-serif italic">Curated moments of natural beauty</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_IMAGES.map((img) => (
            <div key={img.id} className="relative group overflow-hidden bg-stone-100 aspect-[3/4]">
              <img 
                src={img.url} 
                alt={img.alt} 
                className="w-full h-full object-cover transition-opacity duration-500 hover:opacity-90"
              />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-vintage-dark/40">
                <div className="bg-white/90 px-6 py-4 text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-xs font-bold tracking-widest uppercase text-vintage-gold mb-1">{img.category}</p>
                  <p className="font-serif text-lg text-vintage-dark italic">{img.alt}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
            <button className="border border-vintage-dark text-vintage-dark px-10 py-3 font-sans uppercase text-xs tracking-widest hover:bg-vintage-dark hover:text-white transition-colors duration-300">
                View Full Portfolio
            </button>
        </div>
      </div>
    </section>
  );
};
