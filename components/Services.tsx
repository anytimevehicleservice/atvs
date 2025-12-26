import React from 'react';
import { Plane, Mountain, Users, Briefcase, CalendarClock, PartyPopper } from 'lucide-react';

const services = [
  {
    title: 'Event Transportation',
    description: 'Elegant transport for weddings and galas. Arrive in style with our decorated vehicles and chauffeur services.',
    icon: PartyPopper,
  },
  {
    title: 'Group Expeditions',
    description: 'Premium tour buses and spacious vans tailored for large families or corporate groups exploring the region.',
    icon: Users,
  },
  {
    title: 'Airport Transfer',
    description: 'Seamless, punctual transfers to and from airports. Your journey begins the moment you land.',
    icon: Plane,
  },
  {
    title: 'Adventure 4x4',
    description: 'Rugged capability meets luxury. Explore off-road destinations like Mustang without compromising on comfort.',
    icon: Mountain,
  },
  {
    title: 'Long-Term Leasing',
    description: 'Flexible long-term rental solutions for expatriates and extended business stays.',
    icon: CalendarClock,
  },
  {
    title: 'Corporate Fleet',
    description: 'Professional mobility solutions for business meetings, staff transport, and corporate events.',
    icon: Briefcase,
  },
];

const Services: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <span className="text-amber-700 font-bold tracking-widest text-xs uppercase">Our Expertise</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-serif text-stone-900">
            Travels & Tour Services
          </h2>
          <div className="w-16 h-0.5 bg-stone-300 mx-auto mt-6"></div>
          <p className="mt-6 text-stone-800 max-w-2xl mx-auto font-normal">
             Comprehensive vehicle rental solutions designed for travel, tours, and corporate needs across Nepal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-stone-200 border border-stone-200">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-white p-12 hover:bg-stone-50 transition-colors duration-500 group"
            >
              <div className="mb-6">
                <service.icon className="h-8 w-8 text-stone-600 group-hover:text-amber-700 transition-colors duration-500" />
              </div>
              <h3 className="text-2xl font-serif text-stone-950 mb-4 group-hover:translate-x-1 transition-transform duration-300">
                {service.title}
              </h3>
              <p className="text-stone-800 leading-relaxed font-normal">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;