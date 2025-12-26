import React from 'react';
import { Search, Calendar, MapPin, ArrowRight } from 'lucide-react';

interface HeroProps {
  onSearch: () => void;
}

const Hero: React.FC<HeroProps> = ({ onSearch }) => {
  return (
    <section className="relative h-screen min-h-[700px] bg-stone-900 flex items-center justify-center overflow-hidden" aria-label="Hero Section">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          className="w-full h-full object-cover opacity-60 scale-105 animate-[pulse_10s_ease-in-out_infinite]"
          style={{ animationDuration: '20s' }}
          src="https://res.cloudinary.com/dolg49ujj/image/upload/v1766657684/bus_bssobv.jpg"
          alt="Premier Vehicle Rental and Tours and Travels Service in Kathmandu, Nepal"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-stone-900/90" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        {/* SEO-focused Tagline */}
        <div className="opacity-0 animate-fade-in-up">
          <h2 className="inline-block py-1.5 px-4 border border-white/40 rounded-full text-white text-xs font-black tracking-[0.2em] uppercase mb-8 backdrop-blur-sm">
            Leading Tours and Travels & Vehicle Rental in Nepal
          </h2>
        </div>
        
        <div className="opacity-0 animate-fade-in-up animation-delay-200">
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-serif text-white mb-8 tracking-tight leading-tight">
            Experience Nepal <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500 italic pr-2">Your Way</span>
          </h1>
        </div>
        
        <div className="opacity-0 animate-fade-in-up animation-delay-400">
          <p className="mt-4 max-w-4xl mx-auto text-lg md:text-xl text-stone-100 font-normal leading-relaxed mb-12">
            AnyTimeVehicleService (ATVS) is the trusted name for <strong className="font-bold text-white">vehicle rental and tours and travels in Nepal</strong>. 
            We provide top-tier <strong className="font-bold text-white">car hire in Kathmandu</strong> with a diverse fleet including 
            <strong className="font-bold text-white">luxury cars, versatile vans, reliable hiaces, rugged 4x4 jeeps, and spacious coaster or sutlej buses</strong>. 
            From airport transfers to grand Himalayan tours, we ensure every journey is safe, comfortable, and professional.
          </p>
        </div>

        {/* Floating Search Bar */}
        <div className="opacity-0 animate-fade-in-up animation-delay-600 bg-white/10 backdrop-blur-md border border-white/20 p-2 rounded-full max-w-5xl mx-auto shadow-2xl transition-transform hover:scale-[1.01] duration-500">
           <div className="flex flex-col md:flex-row items-center">
            <div className="flex-1 relative w-full border-b md:border-b-0 md:border-r border-white/10 group">
              <div className="absolute left-6 top-1/2 transform -translate-y-1/2 text-amber-400 group-hover:scale-110 transition-transform">
                <MapPin className="h-5 w-5" />
              </div>
              <input 
                type="text" 
                placeholder="Pick-up Location (e.g., Kathmandu)" 
                className="w-full bg-transparent text-white placeholder-stone-200 pl-16 pr-4 py-4 rounded-full focus:outline-none focus:bg-white/5 transition-colors font-medium"
                aria-label="Pick-up Location"
              />
            </div>
            
            <div className="flex-1 relative w-full border-b md:border-b-0 md:border-r border-white/10 group">
              <div className="absolute left-6 top-1/2 transform -translate-y-1/2 text-amber-400 group-hover:scale-110 transition-transform">
                <Calendar className="h-5 w-5" />
              </div>
              <input 
                type="text" 
                placeholder="Pick-up Date" 
                onFocus={(e) => e.target.type = 'date'}
                onBlur={(e) => e.target.type = 'text'}
                className="w-full bg-transparent text-white placeholder-stone-200 pl-16 pr-4 py-4 rounded-full focus:outline-none focus:bg-white/5 transition-colors font-medium"
                aria-label="Pick-up Date"
              />
            </div>

            <div className="flex-1 relative w-full group">
              <div className="absolute left-6 top-1/2 transform -translate-y-1/2 text-amber-400 group-hover:scale-110 transition-transform">
                <Calendar className="h-5 w-5" />
              </div>
              <input 
                type="text" 
                placeholder="Return Date" 
                onFocus={(e) => e.target.type = 'date'}
                onBlur={(e) => e.target.type = 'text'}
                className="w-full bg-transparent text-white placeholder-stone-200 pl-16 pr-4 py-4 rounded-full focus:outline-none focus:bg-white/5 transition-colors font-medium"
                aria-label="Return Date"
              />
            </div>

            <div className="p-1 w-full md:w-auto">
              <button 
                onClick={onSearch}
                className="w-full md:w-auto bg-white text-stone-900 hover:bg-amber-400 hover:text-stone-900 font-bold py-4 px-8 rounded-full transition duration-300 flex items-center justify-center shadow-lg transform hover:translate-y-[-2px] active:translate-y-0"
              >
                <span>View Fleet</span>
                <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-0 right-0 text-center animate-bounce opacity-0 animate-fade-in-up animation-delay-800">
        <span className="text-white/70 text-xs uppercase tracking-widest font-black">Explore Our Services</span>
      </div>
    </section>
  );
};

export default Hero;