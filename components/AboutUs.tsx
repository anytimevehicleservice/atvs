import React from 'react';
import { 
  CheckCircle2, 
  Award, 
  Target, 
  Eye, 
  ShieldCheck, 
  Heart, 
  Zap, 
  Scale, 
  Compass, 
  Leaf, 
  Milestone,
  History
} from 'lucide-react';

interface AboutUsProps {
  standalone?: boolean;
}

const AboutUs: React.FC<AboutUsProps> = ({ standalone = false }) => {
  const highlights = [
    "Transparent Pricing",
    "Quality Assurance",
    "24/7 Support",
    "Convenient Booking"
  ];

  const coreValues = [
    {
      title: "Uncompromising Safety",
      desc: "Our vehicles undergo rigorous multi-point inspections and are maintained to international safety standards.",
      icon: ShieldCheck
    },
    {
      title: "Nepalese Hospitality",
      desc: "We treat every traveler as a guest of honor, ensuring warm, personalized service from inquiry to drop-off.",
      icon: Heart
    },
    {
      title: "Operational Velocity",
      desc: "Time is precious. We optimize every logistic to ensure punctuality and seamless transitions across all routes.",
      icon: Zap
    },
    {
      title: "Ethical Integrity",
      desc: "Transparent pricing and honest communication are the bedrock of our long-standing reputation since 2002.",
      icon: Scale
    }
  ];

  const milestones = [
    { year: "2002", event: "Foundation of ATVS in Kathmandu with a fleet of just 5 vehicles." },
    { year: "2010", event: "Expansion into the trekking and tourism sector with specialized 4x4 off-roaders." },
    { year: "2018", event: "Digitization of booking services and arrival of our first luxury tour buses." },
    { year: "2024", event: "Voted #1 Premier Vehicle Service with a diverse fleet of over 200 units." }
  ];

  return (
    <div className={`bg-white min-h-screen ${standalone ? 'pt-20' : ''}`}>
      {/* Header Section - Only shown on the dedicated About page */}
      {standalone && (
        <section className="relative h-[45vh] min-h-[400px] flex items-center justify-center bg-stone-900 overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src="https://res.cloudinary.com/dolg49ujj/image/upload/v1766664532/rangerover_ayk5jl.jpg" 
              alt="ATVS Premium Service" 
              className="w-full h-full object-cover opacity-40 grayscale"
            />
            <div className="absolute inset-0 bg-stone-900/60"></div>
          </div>
          <div className="relative z-10 text-center px-4 animate-fade-in-up">
            <span className="text-amber-500 font-black tracking-[0.3em] text-[10px] uppercase mb-4 block">Travel Excellence</span>
            <h1 className="text-5xl md:text-8xl font-serif text-white mb-6 leading-tight">About <span className="italic">ATVS</span></h1>
            <div className="w-20 h-1 bg-amber-600 mx-auto"></div>
          </div>
        </section>
      )}

      {/* Main Story Section */}
      <section className="py-24 overflow-hidden border-b border-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-24 items-center">
            <div className="relative mb-16 lg:mb-0 animate-fade-in-up">
              <div className="absolute top-0 -left-10 w-full h-full bg-stone-100 -z-10 transform -translate-y-6 -translate-x-6"></div>
              <div className="relative">
                <img 
                  src="https://res.cloudinary.com/dolg49ujj/image/upload/v1766664532/rangerover_ayk5jl.jpg" 
                  alt="AnyTimeVehicleService Fleet in Nepal" 
                  className="w-full h-[600px] object-cover shadow-2xl grayscale-[10%]"
                />
                <div className="absolute -bottom-10 -right-10 bg-stone-900 p-8 text-white max-w-xs shadow-xl hidden md:block border-l-4 border-amber-600">
                  <p className="font-serif text-3xl italic mb-2">"Excellence in every mile."</p>
                  <p className="text-stone-200 text-[10px] tracking-widest uppercase font-black">— Hari Krishna Shrestha, CEO</p>
                </div>
              </div>
            </div>

            <div className="animate-fade-in-up animation-delay-200">
              <span className="text-amber-700 font-bold tracking-widest text-xs uppercase mb-4 block">Our Story</span>
              <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-8 leading-tight">
                A higher standard <br/> of Nepal exploration.
              </h2>
              <div className="space-y-6 text-lg text-stone-800 font-normal leading-relaxed">
                <p>
                  At <span className="font-bold text-stone-950">AnyTimeVehicleService</span>, we believe that the journey matters just as much as the destination. Based in <span className="font-bold text-stone-950">Kathmandu, Nepal</span>, we have been dedicated to transforming the <span className="font-bold text-stone-950">vehicle rental and tours and travels</span> landscape into something seamless, personalized, and truly exceptional.
                </p>
                <p>
                  Whether you seek the refined comfort of a <span className="font-bold text-stone-950">luxury car</span> for a wedding, the versatility of a <span className="font-bold text-stone-950">van or hiace</span> for airport drops, or the robust reliability of a <span className="font-bold text-stone-950">4x4 jeep</span> and <span className="font-bold text-stone-950">coaster or sutlej bus</span> for group tours, our curated fleet is designed to meet the highest standards of quality.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-12 border-t border-stone-200 pt-10">
                <div className="relative group">
                  <div className="flex items-baseline space-x-2">
                    <p className="text-6xl font-serif text-amber-700 leading-none">22+</p>
                    <Award className="h-6 w-6 text-amber-600" />
                  </div>
                  <p className="text-sm text-stone-900 uppercase tracking-[0.2em] mt-3 font-black">Years of Excellence</p>
                  <p className="text-[10px] text-amber-800 font-black uppercase tracking-widest mt-1">ESTABLISHED 2002</p>
                </div>
                <div className="pt-2">
                  <p className="text-5xl font-serif text-stone-900">10k+</p>
                  <p className="text-xs text-stone-800 uppercase tracking-widest mt-2 font-black">Journeys Completed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW SECTION 1: Our Core Values */}
      <section className="py-24 bg-stone-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
             <span className="text-amber-700 font-bold tracking-widest text-xs uppercase mb-3 block">Foundation of Trust</span>
             <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-6">Our Core Values</h2>
             <div className="w-20 h-0.5 bg-amber-600 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((value, idx) => (
              <div key={idx} className="bg-white p-10 border border-stone-100 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-2">
                <div className="bg-stone-50 w-16 h-16 flex items-center justify-center mb-8 border border-stone-100 group-hover:bg-stone-900 transition-colors duration-500">
                  <value.icon className="h-7 w-7 text-stone-900 group-hover:text-amber-500 transition-colors" />
                </div>
                <h3 className="text-xl font-serif text-stone-900 mb-4 uppercase tracking-widest">{value.title}</h3>
                <p className="text-sm text-stone-500 font-light leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEW SECTION 2: The ATVS Advantage */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-24 items-center">
            <div>
              <span className="text-amber-700 font-bold tracking-widest text-xs uppercase mb-4 block">The Advantage</span>
              <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-8 leading-tight">
                Why we are the first <br/> choice for travelers.
              </h2>
              
              <div className="space-y-10">
                <div className="flex items-start">
                  <div className="bg-amber-700 p-4 mr-6 flex-shrink-0">
                    <Compass className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black uppercase tracking-widest text-stone-900 mb-2">Unmatched Local Expertise</h3>
                    <p className="text-stone-600 text-sm font-light leading-relaxed">Our chauffeurs and tour planners have a deep understanding of Nepal’s topography, culture, and hidden routes that only decades of experience can provide.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-stone-900 p-4 mr-6 flex-shrink-0">
                    <Leaf className="h-6 w-6 text-amber-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black uppercase tracking-widest text-stone-900 mb-2">Sustainable & Modern Fleet</h3>
                    <p className="text-stone-600 text-sm font-light leading-relaxed">From eco-friendly electric vehicles for city commutes to low-emission SUVs for mountain trails, our fleet is the most modern and well-maintained in the region.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-stone-100 p-4 mr-6 flex-shrink-0">
                    <Award className="h-6 w-6 text-stone-900" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black uppercase tracking-widest text-stone-900 mb-2">Bespoke Concierge Care</h3>
                    <p className="text-stone-600 text-sm font-light leading-relaxed">Every journey is unique. Our concierge desk handles everything from restaurant bookings to emergency logistics, providing a true white-glove experience.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative mt-16 lg:mt-0">
              <img 
                src="https://res.cloudinary.com/dolg49ujj/image/upload/v1768560098/sutlej_yguf6l.webp" 
                alt="ATVS Tourist Bus Fleet" 
                className="w-full h-[550px] object-cover shadow-2xl"
              />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-stone-100 -z-10 pointer-events-none"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24 bg-stone-50 border-y border-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-12 border border-stone-100 hover:shadow-lg transition-shadow duration-500 group">
              <div className="flex items-center mb-8">
                <Eye className="h-8 w-8 text-amber-700 mr-5" />
                <h3 className="text-3xl font-serif text-stone-900 uppercase tracking-widest">Our Vision</h3>
              </div>
              <p className="text-stone-700 font-normal leading-relaxed text-lg">
                To be the premier <span className="font-bold text-stone-950">vehicle rental and tours and travels service in Nepal</span>, empowering travelers to explore the country’s breathtaking landscapes and rich culture with unparalleled comfort.
              </p>
            </div>
            <div className="bg-white p-12 border border-stone-100 hover:shadow-lg transition-shadow duration-500 group">
              <div className="flex items-center mb-8">
                <Target className="h-8 w-8 text-amber-700 mr-5" />
                <h3 className="text-3xl font-serif text-stone-900 uppercase tracking-widest">Our Mission</h3>
              </div>
              <p className="text-stone-700 font-normal leading-relaxed text-lg">
                To transform the way tourists experience <span className="font-bold text-stone-950">tours and travels in Nepal</span> through reliable vehicle rentals and exceptional service, ensuring every single journey is an unforgettable adventure.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* NEW SECTION 3: Our Milestones Timeline */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
             <span className="text-amber-700 font-bold tracking-widest text-xs uppercase mb-3 block">Evolution of Excellence</span>
             <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-6">Our Journey</h2>
             <div className="w-20 h-0.5 bg-amber-600 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border border-stone-100">
            {milestones.map((milestone, idx) => (
              <div key={idx} className="relative p-10 border-r border-stone-100 last:border-r-0 hover:bg-stone-50 transition-colors group">
                 <History className="h-10 w-10 text-stone-200 group-hover:text-amber-700/20 absolute top-8 right-8 transition-colors" />
                 <span className="text-5xl font-serif text-amber-700 block mb-6">{milestone.year}</span>
                 <p className="text-stone-800 text-sm font-medium leading-relaxed">{milestone.event}</p>
                 <div className="mt-8 h-1 w-0 bg-amber-700 group-hover:w-full transition-all duration-500"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Promises */}
      <section className="py-24 bg-stone-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {highlights.map((text, idx) => (
              <div key={idx} className="flex flex-col items-center text-center group">
                <CheckCircle2 className="h-8 w-8 text-amber-500 mb-6 group-hover:scale-110 transition-transform" />
                <span className="text-xs font-black uppercase tracking-widest text-stone-300 group-hover:text-white transition-colors">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;