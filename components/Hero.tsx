
import React from 'react';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';

interface HeroProps {
  onSearch: () => void;
}

const Hero: React.FC<HeroProps> = ({ onSearch }) => {
  return (
    <section className="relative min-h-[100svh] bg-stone-900 flex items-center justify-center overflow-hidden" aria-label="Hero Section">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          className="w-full h-full object-cover opacity-60 scale-105 animate-[pulse_20s_ease-in-out_infinite]"
          src="https://res.cloudinary.com/dolg49ujj/image/upload/f_auto,q_auto,w_1920/v1766657684/bus_bssobv.jpg"
          alt="Premier Vehicle Rental and Tours and Travels Service in Kathmandu, Nepal"
          fetchPriority="high"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-stone-900/90" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-32 pb-20">
        {/* SEO-focused Tagline */}
        <div className="opacity-0 animate-fade-in-up">
          <h2 className="inline-block py-1.5 px-4 border border-white/40 rounded-full text-white text-[10px] sm:text-xs font-black tracking-[0.2em] uppercase mb-6 sm:mb-8 backdrop-blur-sm">
            Leading Tours and Travels & Vehicle Rental in Nepal
          </h2>
        </div>
        
        <div className="opacity-0 animate-fade-in-up animation-delay-200">
          <h1 className="text-4xl sm:text-7xl md:text-8xl font-serif text-white mb-6 sm:mb-8 tracking-tight leading-[1.1]">
            Experience Nepal <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500 italic pr-2">Your Way</span>
          </h1>
        </div>
        
        <div className="opacity-0 animate-fade-in-up animation-delay-400">
          <p className="mt-4 max-w-3xl mx-auto text-base sm:text-lg md:text-xl text-stone-100 font-normal leading-relaxed mb-10 sm:mb-12 px-2">
            AnyTimeVehicleService (ATVS) is the trusted name for <strong className="font-bold text-white">vehicle rental and tours and travels in Nepal</strong>. 
            We provide top-tier <strong className="font-bold text-white">car hire in Kathmandu</strong> with a diverse fleet of 
            <strong className="font-bold text-white">luxury cars, vans, hiaces, jeeps, and buses</strong>.
          </p>
        </div>

        {/* Floating Search Bar */}
        <div className="opacity-0 animate-fade-in-up animation-delay-600 bg-white/10 backdrop-blur-md border border-white/20 p-1.5 sm:p-2 rounded-3xl md:rounded-full max-w-5xl mx-auto shadow-2xl transition-transform hover:scale-[1.01] duration-500">
           <div className="flex flex-col md:flex-row items-stretch md:items-center">
            <div className="flex-1 relative border-b md:border-b-0 md:border-r border-white/10 group">
              <div className="absolute left-6 top-1/2 transform -translate-y-1/2 text-amber-400 group-hover:scale-110 transition-transform">
                <MapPin className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>
              <input 
                type="text" 
                placeholder="Pick-up Location" 
                className="w-full bg-transparent text-white placeholder-stone-300 pl-14 sm:pl-16 pr-4 py-4 sm:py-5 focus:outline-none focus:bg-white/5 transition-colors font-medium text-sm sm:text-base"
                aria-label="Pick-up Location"
              />
            </div>
            
            <div className="flex-1 relative border-b md:border-b-0 md:border-r border-white/10 group">
              <div className="absolute left-6 top-1/2 transform -translate-y-1/2 text-amber-400 group-hover:scale-110 transition-transform">
                <Calendar className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>
              <input 
                type="text" 
                placeholder="Pick-up Date" 
                onFocus={(e) => e.target.type = 'date'}
                onBlur={(e) => e.target.type = 'text'}
                className="w-full bg-transparent text-white placeholder-stone-300 pl-14 sm:pl-16 pr-4 py-4 sm:py-5 focus:outline-none focus:bg-white/5 transition-colors font-medium text-sm sm:text-base"
                aria-label="Pick-up Date"
              />
            </div>

            <div className="flex-1 relative group">
              <div className="absolute left-6 top-1/2 transform -translate-y-1/2 text-amber-400 group-hover:scale-110 transition-transform">
                <Calendar className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>
              <input 
                type="text" 
                placeholder="Return Date" 
                onFocus={(e) => e.target.type = 'date'}
                onBlur={(e) => e.target.type = 'text'}
                className="w-full bg-transparent text-white placeholder-stone-300 pl-14 sm:pl-16 pr-4 py-4 sm:py-5 focus:outline-none focus:bg-white/5 transition-colors font-medium text-sm sm:text-base"
                aria-label="Return Date"
              />
            </div>

            <div className="p-1.5 md:p-1 w-full md:w-auto">
              <button 
                onClick={onSearch}
                className="w-full md:w-auto bg-white text-stone-900 hover:bg-amber-400 hover:text-stone-900 font-bold py-4 sm:py-5 px-8 sm:px-10 rounded-2xl md:rounded-full transition duration-300 flex items-center justify-center shadow-lg transform hover:translate-y-[-2px] active:translate-y-0 text-xs sm:text-sm uppercase tracking-widest"
              >
                <span>View Fleet</span>
                <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-0 right-0 text-center animate-bounce hidden sm:block">
        <span className="text-white/40 text-[10px] uppercase tracking-[0.3em] font-black">Explore Our Services</span>
      </div>
    </section>
  );
};

export default Hero;
