import React from 'react';
import { Car, MousePointerClick, MapPin, Coffee } from 'lucide-react';

interface BookingProcessProps {
  onNavigate?: (page: string) => void;
}

const steps = [
  {
    title: 'Select Vehicle',
    description: 'Choose your preferred vehicle from our curated collection of SUVs, sedans, and luxury buses.',
    icon: Car,
  },
  {
    title: 'Instant Booking',
    description: 'Secure your reservation instantly via our app or personal concierge service.',
    icon: MousePointerClick,
  },
  {
    title: 'Pick-Up / Drop',
    description: 'Designate your ideal pick-up location, or let us bring the vehicle to your doorstep.',
    icon: MapPin,
  },
  {
    title: 'Drive Away',
    description: 'Enjoy the journey with our premium safety features and 24/7 support.',
    icon: Coffee,
  },
];

const BookingProcess: React.FC<BookingProcessProps> = ({ onNavigate }) => {
  return (
    <section className="py-32 bg-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24">
           <div className="max-w-3xl">
              <span className="text-amber-700 font-bold tracking-widest text-sm uppercase mb-4 block">How It Works</span>
              <h2 className="text-5xl md:text-6xl font-serif text-stone-900 mb-8 leading-tight">
                Effortless Experience
              </h2>
              <p className="text-xl md:text-2xl text-stone-800 font-normal leading-relaxed">
                We've streamlined the rental process to get you on the road in minutes, not hours.
              </p>
           </div>
           <div className="hidden md:block pb-2">
             <button 
                onClick={() => onNavigate && onNavigate('booking-policy')}
                className="text-stone-950 font-black uppercase tracking-widest text-sm border-b-2 border-stone-950 pb-2 hover:text-amber-700 hover:border-amber-700 transition-colors"
             >
                Read Booking Policy
             </button>
           </div>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-16 left-0 w-full h-px bg-stone-300 z-0"></div>

          {steps.map((step, index) => (
            <div key={index} className="relative z-10 pt-4 group">
              <div className="bg-stone-100 mb-8 inline-block pr-6">
                 <div className="w-24 h-24 bg-white border border-stone-200 flex items-center justify-center shadow-lg group-hover:border-amber-500 group-hover:shadow-amber-500/20 transition-all duration-300 rounded-none">
                    <step.icon className="h-10 w-10 text-stone-900 group-hover:text-amber-600 transition-colors duration-300" />
                 </div>
              </div>
              <div className="flex items-baseline mb-4">
                 <span className="text-sm font-black text-amber-700 mr-3">0{index + 1}.</span>
                 <h3 className="text-2xl md:text-3xl font-serif text-stone-950">{step.title}</h3>
              </div>
              <p className="text-base md:text-lg text-stone-800 leading-relaxed font-normal pr-4">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BookingProcess;