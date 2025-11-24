import React from 'react';
import { Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="footer" className="bg-vintage-dark text-vintage-cream pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16 border-b border-white/10 pb-12">
          
          {/* Brand */}
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-serif mb-6 tracking-wide">JULIA'S FLORAL</h2>
            <p className="text-stone-400 font-light leading-relaxed mb-6 max-w-xs mx-auto md:mx-0">
              Bringing the timeless elegance of nature into your daily life through bespoke floral design and artistic curation.
            </p>
            <div className="flex justify-center md:justify-start space-x-6 text-stone-400">
              <a href="#" className="hover:text-vintage-rose transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-vintage-rose transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-vintage-rose transition-colors"><Mail size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center">
             <h3 className="text-sm font-bold tracking-[0.2em] uppercase mb-8 text-vintage-gold">Explore</h3>
             <ul className="space-y-4 font-serif text-stone-300 italic">
               <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
               <li><a href="#gallery" className="hover:text-white transition-colors">Portfolio</a></li>
               <li><a href="#assistant" className="hover:text-white transition-colors">AI Concierge</a></li>
               <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
               <li><a href="#" className="hover:text-white transition-colors">Workshops</a></li>
             </ul>
          </div>

          {/* Contact */}
          <div className="text-center md:text-right">
             <h3 className="text-sm font-bold tracking-[0.2em] uppercase mb-8 text-vintage-gold">Contact</h3>
             <div className="flex flex-col items-center md:items-end space-y-4 text-stone-300 font-light">
                <div className="flex items-center">
                   <span className="mr-3">123 Blossom Lane, Dallas, TX 75201</span>
                   <MapPin size={16} className="text-vintage-gold" />
                </div>
                <div className="flex items-center">
                   <span className="mr-3">(214) 555-0198</span>
                   <Phone size={16} className="text-vintage-gold" />
                </div>
                <div className="flex items-center">
                   <span className="mr-3">hello@juliasfloraldallas.com</span>
                   <Mail size={16} className="text-vintage-gold" />
                </div>
             </div>
             <div className="mt-6 text-sm text-stone-500">
               <p>Mon - Fri: 9am - 6pm</p>
               <p>Sat: 10am - 4pm</p>
             </div>
          </div>
        </div>

        <div className="text-center text-stone-600 text-xs font-sans tracking-widest uppercase">
          &copy; {new Date().getFullYear()} Julia's Floral. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};
