import React, { useState } from 'react';
import { Sparkles, Send, Loader2, Heart } from 'lucide-react';
import { getFloralRecommendation } from '../services/geminiService';
import { AIResponse } from '../types';

export const FloralAssistant: React.FC = () => {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AIResponse | null>(null);
  const [error, setError] = useState('');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await getFloralRecommendation(query);
      setResult(response);
    } catch (err) {
      setError("Our floral muse is currently unavailable. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="assistant" className="py-24 bg-vintage-green text-white relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-vintage-rose/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center justify-center p-2 bg-white/10 rounded-full mb-6">
            <Sparkles className="w-5 h-5 text-vintage-gold mr-2" />
            <span className="text-sm font-sans tracking-widest uppercase text-vintage-gold">AI Concierge</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Find Your Perfect Arrangement</h2>
          <p className="text-white/80 text-lg font-light leading-relaxed">
            Describe an occasion, a feeling, or a person, and let our vintage-inspired AI curate the perfect floral expression and card message for you.
          </p>
        </div>

        {/* Input Area */}
        <div className="max-w-2xl mx-auto bg-white/5 backdrop-blur-sm p-2 rounded-full border border-white/20 shadow-xl mb-12">
          <form onSubmit={handleSearch} className="flex items-center">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g., 'An apology to my wife involving red roses' or 'Rustic autumn birthday'..."
              className="flex-grow bg-transparent border-none text-white placeholder-white/50 px-6 py-3 focus:outline-none focus:ring-0 font-sans text-lg w-full"
            />
            <button
              type="submit"
              disabled={isLoading || !query.trim()}
              className="bg-vintage-gold hover:bg-[#a68b65] text-vintage-dark p-3 rounded-full transition-all disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0 ml-2"
            >
              {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Send className="w-6 h-6" />}
            </button>
          </form>
        </div>

        {/* Error Message */}
        {error && (
          <div className="max-w-2xl mx-auto text-center p-4 bg-red-500/20 border border-red-500/30 rounded-lg text-red-100 mb-8">
            {error}
          </div>
        )}

        {/* Results Area */}
        {result && (
          <div className="max-w-4xl mx-auto bg-vintage-cream text-vintage-dark rounded-xl shadow-2xl overflow-hidden animate-fade-in-up">
            <div className="grid md:grid-cols-2">
              <div className="p-8 md:p-12 flex flex-col justify-center border-b md:border-b-0 md:border-r border-vintage-gold/20">
                <h3 className="font-serif text-2xl mb-4 text-vintage-green italic">Our Suggestion</h3>
                <p className="font-sans text-lg leading-relaxed mb-6 text-stone-600">
                  {result.suggestion}
                </p>
                <div className="mb-6">
                  <h4 className="font-sans text-xs uppercase tracking-widest text-vintage-gold mb-3 font-bold">Recommended Stems</h4>
                  <div className="flex flex-wrap gap-2">
                    {result.flowers.map((flower, idx) => (
                      <span key={idx} className="bg-stone-100 text-stone-600 px-3 py-1 rounded-full text-sm border border-stone-200">
                        {flower}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                   <h4 className="font-sans text-xs uppercase tracking-widest text-vintage-gold mb-3 font-bold">Palette</h4>
                   <div className="flex gap-2">
                      {result.colorPalette.map((color, idx) => (
                        <div key={idx} className="group relative">
                             <div className="w-8 h-8 rounded-full border border-stone-200 shadow-sm" style={{ backgroundColor: color.startsWith('#') ? color : '#e5e5e5' }} title={color}></div>
                             <span className="text-[10px] text-stone-400 opacity-0 group-hover:opacity-100 absolute -bottom-4 left-0 whitespace-nowrap">{color}</span>
                        </div>
                      ))}
                   </div>
                </div>
              </div>
              
              <div className="bg-stone-100 p-8 md:p-12 flex flex-col justify-center relative">
                <div className="absolute top-6 right-6 text-vintage-rose opacity-20">
                  <Heart size={120} />
                </div>
                <div className="relative z-10">
                  <h3 className="font-serif text-2xl mb-6 text-vintage-green italic">For the Card</h3>
                  <div className="bg-white p-8 shadow-sm border border-stone-200 relative">
                    <span className="text-4xl text-vintage-gold font-serif absolute top-2 left-2 opacity-30">"</span>
                    <p className="font-serif text-xl text-center italic text-stone-700 leading-relaxed my-2">
                      {result.cardMessage}
                    </p>
                    <span className="text-4xl text-vintage-gold font-serif absolute bottom-0 right-4 opacity-30">"</span>
                  </div>
                  <div className="mt-8 text-center">
                    <button className="text-sm font-sans uppercase tracking-widest text-vintage-gold hover:text-vintage-green transition-colors border-b border-vintage-gold pb-1">
                      Proceed to Order with this Design
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
