import React from 'react';
import { ShieldCheck, Clock, Zap, Heart, Map, Headphones } from 'lucide-react';

const features = [
  {
    name: 'Premium Fleet',
    description: 'Access a meticulously maintained collection of premium car, van, hiace, jeep, coaster, sutlej and electric vehicles.',
    icon: Zap,
  },
  {
    name: '24/7 Service',
    description: 'Our AI and human support teams are available around the clock to assist with your journey.',
    icon: Headphones,
  },
  {
    name: 'Comprehensive Insurance',
    description: 'Drive with total peace of mind knowing you are fully protected with our premium coverage.',
    icon: ShieldCheck,
  },
  {
    name: 'Instant Booking',
    description: 'Seamless digital experience from selection to unlocking your vehicle with your phone.',
    icon: Clock,
  },
  {
    name: 'Anywhere Delivery',
    description: 'We deliver your chosen vehicle directly to your home, office, or hotel.',
    icon: Map,
  },
  {
    name: 'Best Price Guarantee',
    description: 'Competitive rates on all premium vehicles with transparent pricing and no hidden fees.',
    icon: Heart,
  },
];

const Features: React.FC = () => {
  return (
    <section className="py-24 bg-stone-900 text-stone-100" aria-labelledby="features-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20 items-end">
           <div>
              <h2 id="features-heading" className="text-amber-500 font-black tracking-widest uppercase text-xs mb-3">Why Choose Us</h2>
              <p className="text-4xl md:text-5xl font-serif text-white">
                A higher standard <br/> of car rental.
              </p>
           </div>
           <p className="text-lg text-stone-200 leading-relaxed font-normal">
             Experience the difference with AnyTimeVehicleService. We prioritize your comfort, safety, and satisfaction above all else, ensuring every mile is a memory.
           </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {features.map((feature) => (
            <div key={feature.name} className="relative group">
              <div className="absolute -inset-4 rounded-xl bg-stone-800/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative">
                  <div className="flex items-center justify-center h-14 w-14 rounded-none bg-stone-800 border border-stone-700 text-amber-500 mb-6 group-hover:bg-amber-700 group-hover:text-white group-hover:border-amber-700 transition-all duration-300">
                    <feature.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-serif text-white mb-3 tracking-wide">{feature.name}</h3>
                  <p className="text-stone-300 leading-relaxed font-normal">
                    {feature.description}
                  </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;