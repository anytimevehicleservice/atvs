import React from 'react';
import { UserCheck, Map, Clock, Star, Shield, Wine, CheckCircle2 } from 'lucide-react';
import CustomerSupport from './CustomerSupport';

const services = [
  {
    title: 'Private Chauffeur',
    description: 'Our elite corps of professional drivers are vetted for discretion, punctuality, and local knowledge. Relax and work or rest while we navigate.',
    icon: UserCheck,
  },
  {
    title: 'Bespoke Itineraries',
    description: 'From hidden gems in the Himalayas to the finest dining in Kathmandu, our experts craft personalized travel plans tailored to your tastes.',
    icon: Map,
  },
  {
    title: 'VIP Airport Services',
    description: 'Skip the queues with our airside meet-and-greet service. We handle your luggage and logistics from the moment you step off the plane.',
    icon: Star,
  },
  {
    title: 'Event Logistics',
    description: 'Seamless transportation coordination for weddings, corporate summits, and high-profile galas. We manage the movement of your entire guest list.',
    icon: Wine,
  },
  {
    title: 'Secure Transport',
    description: 'For clients requiring elevated security measures, we offer armored vehicles and trained close-protection officers upon request.',
    icon: Shield,
  },
  {
    title: '24/7 Lifestyle Support',
    description: 'Beyond the drive, our concierge desk assists with hotel bookings, restaurant reservations, and procuring exclusive access to local experiences.',
    icon: Clock,
  },
];

const Concierge: React.FC = () => {
  return (
    <div className="bg-stone-50">
      {/* Hero Section */}
      <div className="relative h-[60vh] min-h-[500px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://res.cloudinary.com/dolg49ujj/image/upload/v1766664532/rangerover_ayk5jl.jpg"
            alt="Concierge Service"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-stone-900/60 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center text-center">
          <span className="text-amber-400 font-bold tracking-[0.3em] uppercase text-xs mb-4 animate-fade-in-up">ATVS Signature Services</span>
          <h1 className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight animate-fade-in-up animation-delay-200">
            The Art of <br/> <span className="italic text-stone-300">Personal Service</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-stone-200 font-normal leading-relaxed animate-fade-in-up animation-delay-400">
            Elevating your journey beyond transportation. We curate seamless experiences designed around your specific needs and desires.
          </p>
        </div>
      </div>

      {/* Introduction */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="animate-fade-in-up">
            <h2 className="text-4xl font-serif text-stone-900 mb-6">Beyond the Drive</h2>
            <div className="w-20 h-0.5 bg-amber-700 mb-8"></div>
            <p className="text-stone-800 font-normal leading-relaxed mb-6">
              Time is your most valuable asset. The ATVS Concierge service is designed to give it back to you. Whether you are traveling for business or leisure, our dedicated team handles the minutiae of logistics so you can focus on what truly matters.
            </p>
            <p className="text-stone-800 font-normal leading-relaxed mb-8">
              We don't just provide a vehicle; we provide a complete mobility solution. From the moment you inquire to the completion of your journey, every interaction is handled with white-glove attention to detail.
            </p>
            
            <div className="space-y-4">
              {['Dedicated Relationship Manager', 'Priority Vehicle Access', 'Flexible Cancellation Policies'].map((item) => (
                <div key={item} className="flex items-center">
                  <CheckCircle2 className="h-5 w-5 text-amber-700 mr-3" />
                  <span className="text-stone-900 text-sm font-bold tracking-wide uppercase">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative animate-fade-in-up animation-delay-200">
            <div className="absolute -inset-4 border border-stone-200 z-0 transform translate-x-4 translate-y-4"></div>
            <img 
              src="https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
              alt="Concierge Assistance" 
              className="relative z-10 w-full h-auto shadow-2xl grayscale-[10%]" 
            />
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-stone-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <span className="text-amber-500 font-bold tracking-widest text-xs uppercase">What We Offer</span>
            <h2 className="mt-4 text-4xl font-serif text-white">Curated Experiences</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-stone-800/50 p-8 border border-stone-700 hover:border-amber-700 transition-colors duration-300 group animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                <service.icon className="h-8 w-8 text-stone-400 group-hover:text-amber-500 transition-colors mb-6" />
                <h3 className="text-xl font-serif mb-4 text-stone-100">{service.title}</h3>
                <p className="text-stone-300 font-normal leading-relaxed text-sm">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Support Section */}
      <CustomerSupport />
    </div>
  );
};

export default Concierge;