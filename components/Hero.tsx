import React from 'react';
import { ArrowRight, Car } from 'lucide-react';

interface HeroProps {
  onSearch: () => void;
}

const Hero: React.FC<HeroProps> = ({ onSearch }) => {
  return (
    <section className="relative min-h-[100svh] bg-stone-900 flex items-center justify-center overflow-hidden" aria-label="Nepal Premier Vehicle Rental Hero">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          className="w-full h-full object-cover opacity-60 scale-105 animate-[pulse_20s_ease-in-out_infinite]"
          src="https://res.cloudinary.com/dolg49ujj/image/upload/f_auto,q_auto,w_1920/v1766657684/bus_bssobv.jpg"
          alt="Luxury Vehicle Rental and Tours and Travels Service in Kathmandu, Nepal"
          fetchPriority="high"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-stone-900/90" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-32 pb-20">
        {/* SEO-optimized Tagline: Incorporates 'Kathmandu' and 'Premier' keywords */}
        <div className="opacity-0 animate-fade-in-up">
          <h2 className="inline-block py-2 px-6 border border-white/20 rounded-full text-white text-[10px] sm:text-xs font-black tracking-[0.3em] uppercase mb-8 sm:mb-10 backdrop-blur-md bg-white/5">
            Nepal's #1 Premier Vehicle Rental & Tour Service
          </h2>
        </div>
        
        <div className="opacity-0 animate-fade-in-up animation-delay-200">
          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-serif text-white mb-8 sm:mb-10 tracking-tighter leading-[0.95]">
            Experience Nepal <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-400 to-amber-600 italic pr-4">Your Way</span>
          </h1>
        </div>
        
        <div className="opacity-0 animate-fade-in-up animation-delay-400">
          <p className="mt-4 max-w-4xl mx-auto text-lg sm:text-xl md:text-2xl text-stone-200 font-light leading-relaxed mb-12 sm:mb-16 px-4">
            AnyTimeVehicleService (ATVS) is the trusted leader for <strong className="font-semibold text-white">vehicle rental and tours & travels in Nepal</strong>. 
            We offer premium <strong className="font-semibold text-white">car hire in Kathmandu</strong> with an elite fleet of  
            <strong className="font-semibold text-white"> luxury cars, hiaces, SUVs, and tourist buses</strong> for every terrain.
          </p>
        </div>

        {/* Premium Action Button Area */}
        <div className="opacity-0 animate-fade-in-up animation-delay-600 flex justify-center perspective-1000">
          <button 
            onClick={onSearch}
            className="group relative inline-flex items-center justify-center px-12 py-6 sm:px-20 sm:py-8 overflow-hidden text-white transition-all duration-700 hover:scale-[1.02] active:scale-95"
            aria-label="Book your rental vehicle in Nepal"
          >
            {/* Main Button Background with Luxury Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-amber-600 via-amber-700 to-amber-900 transition-all duration-500 group-hover:from-amber-500 group-hover:via-amber-600 group-hover:to-amber-800"></div>
            
            {/* Outer Glow Effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 shadow-[0_0_50px_rgba(245,158,11,0.4)] transition-opacity duration-500"></div>
            
            {/* Animated Glint / Shimmer */}
            <div className="absolute inset-0 w-full h-full">
              <div className="absolute top-0 -left-[100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[-25deg] group-hover:animate-[glint_1.5s_ease-in-out_infinite]"></div>
            </div>

            {/* Inner Border Detail */}
            <div className="absolute inset-[2px] border border-white/10 pointer-events-none group-hover:border-white/20 transition-colors duration-500"></div>

            <span className="relative flex items-center text-xl sm:text-2xl md:text-3xl font-serif italic tracking-tight pointer-events-none">
              <Car className="mr-4 h-6 w-6 sm:h-8 sm:w-8 text-amber-100/90 group-hover:rotate-[15deg] transition-transform duration-500 ease-out" />
              Book your vehicle
              <ArrowRight className="ml-5 h-6 w-6 sm:h-8 sm:w-8 group-hover:translate-x-3 transition-transform duration-500 ease-out text-amber-100/90" />
            </span>

            {/* Bottom Accent Line */}
            <div className="absolute bottom-0 left-0 h-[3px] bg-white/40 w-0 group-hover:w-full transition-all duration-700 ease-in-out"></div>
          </button>
        </div>
      </div>
      
      <style>{`
        @keyframes glint {
          0% { left: -100%; opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { left: 200%; opacity: 0; }
        }
        .perspective-1000 {
          perspective: 1000px;
        }
      `}</style>
    </section>
  );
};

export default Hero;