import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "What documents are required to rent a car in Nepal?",
      a: "For domestic travelers, a valid Citizenship card or National ID is required. International tourists need a valid Passport and an International Driving Permit (IDP). We manage all paperwork for your tourist car rental in Nepal, ensuring compliance with local laws."
    },
    {
      q: "Is a driver included in the vehicle rental price?",
      a: "Yes, at ATVS, we specialize in car hire with a professional driver in Kathmandu. Self-driving is rare in Nepal due to complex terrain, so we provide certified, experienced chauffeurs to ensure your safety and comfort at no additional labor cost."
    },
    {
      q: "What is the cost of renting a Scorpio for a trip to Pokhara or Mustang?",
      a: "The price for renting a Scorpio or similar SUV depends on the season and duration. High-intent routes like Kathmandu to Pokhara or the rugged terrain of Mustang are competitively priced. Please refer to our official Rate List for transparent, long-tail pricing for specific vehicle models."
    },
    {
      q: "Can I rent a car for a wedding or corporate event in Kathmandu?",
      a: "Absolutely. We offer premium wedding car rental and corporate transport services in Kathmandu. Our fleet includes luxury sedans and decorated SUVs tailored for high-profile events, summits, and marriage ceremonies."
    },
    {
      q: "Do you offer airport pickup and drop-off services at TIA?",
      a: "Yes, we provide 24/7 TIA airport transfer services. We are the premier Kathmandu airport taxi alternative, offering punctual, reliable, and comfortable pick-up and drop-off at Tribhuvan International Airport."
    },
    {
      q: "Are fuel and toll taxes included in the rental cost?",
      a: "Transparency is our priority. Depending on the service package selected, fuel and toll taxes can either be included in a flat rate or billed based on actual consumption. This ensures no hidden fees and builds trust for our long-term clients."
    },
    {
      q: "Do you provide 4x4 vehicles for off-road destinations like Manang and Muktinath?",
      a: "Yes, we specialize in off-road SUV rental in Nepal. We have a robust fleet of 4x4 Jeeps and Land Cruisers specifically maintained for adventure travel to remote destinations like Manang, Muktinath, and Upper Mustang."
    },
    {
      q: "What happens in case of a vehicle breakdown during the trip?",
      a: "We offer 24/7 roadside support and immediate vehicle replacement in the rare event of a mechanical failure. Our commitment to E-E-A-T (Expertise, Experience, Authoritativeness, and Trust) ensures your journey remains uninterrupted."
    }
  ];

  useEffect(() => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqs.map(faq => ({
        "@type": "Question",
        "name": faq.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.a
        }
      }))
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.innerHTML = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return (
    <div className="pt-20 bg-white min-h-screen">
      <section className="relative h-[30vh] min-h-[300px] flex items-center justify-center bg-stone-900 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://res.cloudinary.com/dolg49ujj/image/upload/v1766664532/rangerover_ayk5jl.jpg" 
            alt="ATVS Support" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-stone-900/60"></div>
        </div>
        <div className="relative z-10 text-center px-4">
          <span className="text-amber-500 font-black tracking-[0.3em] text-[10px] uppercase mb-4 block">Help & Support</span>
          <h1 className="text-4xl md:text-6xl font-serif text-white mb-6">Frequently Asked <span className="italic">Questions</span></h1>
          <div className="w-20 h-1 bg-amber-600 mx-auto"></div>
        </div>
      </section>

      <section className="py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-stone-600 text-lg font-light leading-relaxed">
            Find answers to common questions about vehicle rentals, documentation, and tour logistics in Nepal.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border border-stone-200 bg-white shadow-sm overflow-hidden">
              <button 
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-stone-50 transition-colors group"
              >
                <span className="text-lg font-serif text-stone-900 group-hover:text-amber-700 transition-colors">{faq.q}</span>
                {openFaq === idx ? (
                  <ChevronUp className="h-5 w-5 text-amber-700" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-stone-400" />
                )}
              </button>
              <div 
                className={`transition-all duration-300 ease-in-out ${
                  openFaq === idx ? 'max-h-96 opacity-100 p-6 pt-0' : 'max-h-0 opacity-0 pointer-events-none'
                }`}
              >
                <p className="text-stone-600 text-base leading-relaxed font-light border-t border-stone-100 pt-6">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 p-10 bg-stone-900 text-white text-center">
          <h3 className="text-2xl font-serif mb-4">Still have questions?</h3>
          <p className="text-stone-300 font-light mb-8">Our concierge team is available 24/7 to assist with your specific travel needs.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <div className="flex flex-col items-center">
              <span className="text-[10px] font-black uppercase tracking-widest text-amber-500 mb-2">Call Us</span>
              <span className="text-lg font-serif">+977 9851026024</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-[10px] font-black uppercase tracking-widest text-amber-500 mb-2">Email Us</span>
              <span className="text-lg font-serif">anytimevehicleservice@gmail.com</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;