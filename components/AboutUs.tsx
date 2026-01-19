import React from 'react';
import { 
  CheckCircle2, 
  Award, 
  ShieldCheck, 
  Heart, 
  Zap, 
  Scale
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

  return (
    <div className={standalone ? "pt-20 bg-white" : "bg-white"}>
      {/* Standalone Page Hero */}
      {standalone && (
        <section className="relative h-[40vh] min-h-[400px] flex items-center justify-center bg-stone-900 overflow-hidden">
          <div className="absolute inset-0">
             <img 
                src="https://res.cloudinary.com/dolg49ujj/image/upload/v1766664532/rangerover_ayk5jl.jpg" 
                alt="ATVS Fleet" 
                className="w-full h-full object-cover opacity-40 grayscale"
              />
              <div className="absolute inset-0 bg-stone-900/60"></div>
          </div>
          <div className="relative z-10 text-center px-4 animate-fade-in-up">
            <span className="text-amber-500 font-black tracking-[0.3em] text-[10px] uppercase mb-4 block">Premier Travel Legacy</span>
            <h1 className="text-5xl md:text-7xl font-serif text-white mb-6">About <span className="italic">ATVS</span></h1>
            <div className="w-20 h-1 bg-amber-600 mx-auto"></div>
          </div>
        </section>
      )}

      <section className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-24 items-center mb-24">
            <div className="relative mb-16 lg:mb-0">
              <div className="absolute top-0 -left-10 w-full h-full bg-stone-100 -z-10 transform -translate-y-6 -translate-x-6"></div>
              <div className="relative">
                <img 
                  src="https://res.cloudinary.com/dolg49ujj/image/upload/v1766664532/rangerover_ayk5jl.jpg" 
                  alt="AnyTimeVehicleService Fleet in Nepal" 
                  className="w-full h-full object-cover shadow-2xl grayscale-[10%]"
                />
                <div className="absolute -bottom-10 -right-10 bg-stone-900 p-8 text-white max-w-xs shadow-xl hidden md:block border-l-4 border-amber-600">
                  <p className="font-serif text-3xl italic mb-2">"Excellence in every mile."</p>
                  <p className="text-stone-200 text-sm tracking-widest uppercase font-bold">— Hari Krishna Shrestha, CEO</p>
                </div>
              </div>
            </div>

            <div>
              <span className="text-amber-700 font-bold tracking-widest text-xs uppercase mb-4 block">Our Story</span>
              <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-8 leading-tight">
                More than a rental. <br/> A travel legacy.
              </h2>
              <div className="space-y-6 text-lg text-stone-800 font-normal leading-relaxed">
                <p>
                  At <span className="font-bold text-stone-950">AnyTimeVehicleService</span>, we believe that the journey matters just as much as the destination. Based in <span className="font-bold text-stone-950">Kathmandu, Nepal</span>, we have been dedicated to transforming the <span className="font-bold text-stone-950">vehicle rental and tours and travels</span> landscape into something seamless, personalized, and truly exceptional.
                </p>
                <p>
                  Whether you seek the refined comfort of a <span className="font-bold text-stone-950">luxury car</span> for a wedding, the versatility of a <span className="font-bold text-stone-950">van or hiace</span> for airport drops, or the robust reliability of a <span className="font-bold text-stone-950">4x4 jeep</span> and <span className="font-bold text-stone-950">coaster or sutlej bus</span> for group tours, our curated fleet is designed to meet the highest standards of quality and aesthetics for any terrain in Nepal.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-12 border-t border-stone-200 pt-10">
                <div className="relative group">
                  <div className="absolute -left-4 top-0 bottom-0 w-1 bg-amber-600 transition-all duration-500 group-hover:w-2"></div>
                  <div className="flex items-baseline space-x-2">
                    <p className="text-6xl font-serif text-amber-700 leading-none">22+</p>
                    <Award className="h-6 w-6 text-amber-600 animate-pulse" />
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

          {/* Core Values Section */}
          <div className="mb-24">
            <div className="text-center mb-16">
              <span className="text-amber-700 font-bold tracking-widest text-xs uppercase mb-3 block">Foundation of Trust</span>
              <h2 className="text-4xl font-serif text-stone-900">Our Core Values</h2>
              <div className="w-16 h-0.5 bg-stone-300 mx-auto mt-4"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {coreValues.map((value, idx) => (
                <div key={idx} className="bg-stone-50 p-8 border border-stone-100 hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
                  <div className="bg-stone-900 w-12 h-12 flex items-center justify-center mb-6 group-hover:bg-amber-700 transition-colors duration-300">
                    <value.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-serif text-stone-900 mb-4">{value.title}</h3>
                  <p className="text-sm text-stone-600 font-light leading-relaxed">
                    {value.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
            <div className="bg-stone-50 p-10 border border-stone-100 hover:shadow-lg transition-shadow duration-500 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-amber-700/5 -mr-12 -mt-12 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
              <h3 className="text-2xl font-serif text-stone-900 mb-4 border-b border-amber-700/30 pb-4">Our Vision</h3>
              <p className="text-stone-800 font-normal leading-relaxed text-lg">
                To be the premier <span className="font-bold text-stone-950">vehicle rental and tours and travels service in Nepal</span>, empowering travelers to explore the country’s breathtaking landscapes and rich culture with unparalleled comfort and convenience.
              </p>
            </div>
            <div className="bg-stone-50 p-10 border border-stone-100 hover:shadow-lg transition-shadow duration-500 relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-24 h-24 bg-stone-900/5 -mr-12 -mt-12 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
              <h3 className="text-2xl font-serif text-stone-900 mb-4 border-b border-amber-700/30 pb-4">Our Mission</h3>
              <p className="text-stone-800 font-normal leading-relaxed text-lg">
                To transform the way tourists experience <span className="font-bold text-stone-950">tours and travels in Nepal</span> through reliable vehicle rentals and exceptional service, ensuring every single journey is an unforgettable adventure.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {highlights.map((text, idx) => (
              <div key={idx} className="flex flex-col items-center text-center p-6 bg-white border border-stone-200 group hover:border-amber-700 transition-colors duration-300">
                <CheckCircle2 className="h-8 w-8 text-amber-700 mb-4 group-hover:scale-110 transition-transform" />
                <span className="text-sm font-black uppercase tracking-widest text-stone-900">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;