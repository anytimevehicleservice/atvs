import React, { useMemo } from 'react';
import { Tour } from '../types';
import { MOCK_TOURS } from '../constants';
import { ArrowLeft, CheckCircle, MapPin, Calendar, Star, Info, Mountain, Compass } from 'lucide-react';

interface TourDetailProps {
  tourId: string;
  onBack: () => void;
  onBook: () => void;
}

const TourDetail: React.FC<TourDetailProps> = ({ tourId, onBack, onBook }) => {
  const tour = useMemo(() => MOCK_TOURS.find(t => t.id === tourId), [tourId]);

  if (!tour) return (
    <div className="pt-48 pb-24 text-center">
      <h2 className="text-2xl font-serif">Tour not found</h2>
      <button onClick={onBack} className="mt-4 text-amber-700 font-bold uppercase tracking-widest text-xs">Return to Tours</button>
    </div>
  );

  return (
    <div className="pt-24 pb-24 bg-stone-50 min-h-screen">
      {/* Header Banner */}
      <div className="relative h-[75vh] min-h-[600px] overflow-hidden">
        <img 
          src={tour.imageUrl} 
          alt={tour.title} 
          className="w-full h-full object-cover scale-105 animate-[pulse_20s_ease-in-out_infinite]"
        />
        <div className="absolute inset-0 bg-stone-900/60 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/20 to-transparent"></div>
        
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-6 sm:p-12">
           <button 
             onClick={onBack}
             className="mb-12 flex items-center bg-stone-950/80 hover:bg-stone-900 backdrop-blur-md border border-white/20 px-6 py-3 transition-all text-white uppercase tracking-[0.3em] text-[11px] font-black group shadow-xl"
           >
             <ArrowLeft className="h-4 w-4 mr-3 group-hover:-translate-x-1 transition-transform text-amber-500" />
             Return to Experiences
           </button>
           
           <span className="text-amber-500 font-bold tracking-[0.4em] text-[10px] uppercase mb-4 block">Signature Nepal Tour</span>
           <h1 className="text-5xl md:text-8xl font-serif text-white mb-8 leading-[1.1] max-w-6xl">
             {tour.title}
           </h1>
           
           <div className="flex flex-wrap justify-center items-center gap-6 text-white text-[11px] uppercase tracking-[0.2em] font-black">
              <span className="flex items-center border border-white/20 bg-white/5 backdrop-blur-md px-6 py-3">
                <Calendar className="h-4 w-4 mr-3 text-amber-500" /> {tour.duration}
              </span>
              <span className="flex items-center border border-white/20 bg-white/5 backdrop-blur-md px-6 py-3">
                <MapPin className="h-4 w-4 mr-3 text-amber-500" /> {tour.location}
              </span>
              <span className="flex items-center border border-white/20 bg-white/5 backdrop-blur-md px-6 py-3">
                <Mountain className="h-4 w-4 mr-3 text-amber-500" /> Private Transport
              </span>
           </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Content Area */}
          <div className="lg:col-span-8 space-y-16">
            
            {/* Introduction Card */}
            <div className="bg-white p-10 md:p-16 shadow-2xl border border-stone-100">
               <div className="flex items-center space-x-4 mb-8">
                  <div className="w-12 h-px bg-amber-700"></div>
                  <span className="text-amber-700 font-bold tracking-widest text-xs uppercase">The Journey</span>
               </div>
               <p className="text-2xl md:text-3xl font-serif text-stone-900 font-medium leading-[1.6] mb-10 italic">
                 {tour.description}
               </p>
               {tour.quote && (
                  <div className="pl-8 border-l-4 border-amber-500 py-2">
                    <p className="text-stone-800 font-normal text-xl leading-relaxed">
                      "{tour.quote}"
                    </p>
                  </div>
               )}
            </div>

            {/* Deep Dive Section - Spotlighting each location */}
            <div className="space-y-12">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-serif text-stone-900 uppercase tracking-widest">Location Spotlight</h2>
                <Compass className="h-8 w-8 text-stone-400" />
              </div>
              
              {tour.locationDetails.map((location, index) => (
                <div key={index} className="bg-white group overflow-hidden border border-stone-100 shadow-sm hover:shadow-xl transition-all duration-500">
                   <div className="p-10 md:p-12">
                      <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-6">
                         <h3 className="text-3xl font-serif text-stone-900 mb-2 md:mb-0">{location.name}</h3>
                         <span className="text-amber-700 font-bold text-[10px] uppercase tracking-widest opacity-80">
                           {location.subtitle || 'Essential Stop'}
                         </span>
                      </div>
                      <p className="text-lg text-stone-800 font-normal leading-relaxed mb-8">
                        {location.description}
                      </p>
                      {location.highlights && (
                        <div className="flex flex-wrap gap-3">
                          {location.highlights.map((h, i) => (
                            <span key={i} className="px-4 py-2 bg-stone-900 text-white text-[10px] font-bold uppercase tracking-widest border border-stone-800">
                              {h}
                            </span>
                          ))}
                        </div>
                      )}
                   </div>
                </div>
              ))}
            </div>

            {/* Itinerary Timeline */}
            <div className="bg-stone-900 p-12 md:p-20 text-white shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 -mr-32 -mt-32 rounded-full"></div>
               <h2 className="text-4xl font-serif mb-16 relative z-10">Tour Timeline</h2>
               <div className="space-y-0 border-l border-white/30 ml-4 relative z-10">
                 {tour.itinerary.map((item, idx) => (
                   <div key={idx} className="relative pb-16 pl-12 group last:pb-0">
                     <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-amber-500 ring-4 ring-stone-900 group-hover:scale-125 transition-transform"></div>
                     <span className="text-amber-500 font-black uppercase tracking-[0.2em] text-[10px] block mb-4">{item.day}</span>
                     <p className="text-xl md:text-2xl text-white font-medium leading-relaxed">{item.activity}</p>
                   </div>
                 ))}
               </div>
            </div>
          </div>

          {/* Sidebar Area */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Highlights Sidebar */}
            <div className="bg-white p-8 md:p-10 border border-stone-200 shadow-sm sticky top-32">
              <h3 className="text-xs font-black uppercase tracking-[0.3em] text-stone-600 mb-8 border-b border-stone-100 pb-4">Trip Highlights</h3>
              <div className="space-y-6">
                {tour.highlights.map((h, i) => (
                  <div key={i} className="flex items-start group">
                    <Star className="h-5 w-5 text-amber-700 mr-4 flex-shrink-0 group-hover:scale-125 transition-transform" />
                    <p className="text-xs font-bold uppercase tracking-widest text-stone-900 leading-snug">{h}</p>
                  </div>
                ))}
              </div>

              <div className="mt-12 pt-12 border-t border-stone-100">
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-stone-600 mb-6">Service Excellence</h4>
                <div className="space-y-4">
                  <div className="flex items-center text-xs font-bold uppercase tracking-widest text-stone-900">
                    <CheckCircle className="h-4 w-4 text-green-700 mr-3" />
                    Private Chauffeur
                  </div>
                  <div className="flex items-center text-xs font-bold uppercase tracking-widest text-stone-900">
                    <CheckCircle className="h-4 w-4 text-green-700 mr-3" />
                    Insurance Included
                  </div>
                  <div className="flex items-center text-xs font-bold uppercase tracking-widest text-stone-900">
                    <CheckCircle className="h-4 w-4 text-green-700 mr-3" />
                    Bespoke Itinerary
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-stone-100">
                <p className="text-center text-[10px] text-stone-600 font-bold uppercase tracking-widest">
                  Direct Concierge: +977 985-1026024
                </p>
              </div>
            </div>

            {/* Inclusions Card */}
            <div className="bg-stone-50 p-10 border border-stone-200">
               <h3 className="font-serif text-2xl text-stone-900 mb-8">What to Expect</h3>
               <div className="space-y-10">
                  <div>
                     <p className="text-[10px] font-black uppercase tracking-widest text-amber-800 mb-4">Included in Package</p>
                     <ul className="space-y-3">
                       {tour.inclusions.map((item, i) => (
                         <li key={i} className="flex items-start text-sm text-stone-900 font-medium">
                           <span className="mr-3 text-amber-700">•</span> {item}
                         </li>
                       ))}
                     </ul>
                  </div>
                  <div>
                     <p className="text-[10px] font-black uppercase tracking-widest text-red-800 mb-4">Excluded</p>
                     <ul className="space-y-3">
                       {tour.exclusions.map((item, i) => (
                         <li key={i} className="flex items-start text-sm text-stone-700 font-normal">
                           <span className="mr-3 text-stone-400">•</span> {item}
                         </li>
                       ))}
                     </ul>
                  </div>
               </div>
            </div>

            {/* Travel Note */}
            {tour.note && (
               <div className="bg-amber-50 p-8 border border-amber-200 flex items-start">
                  <Info className="h-6 w-6 text-amber-700 mr-4 flex-shrink-0 mt-1" />
                  <p className="text-sm text-stone-900 font-medium leading-relaxed italic">
                    {tour.note}
                  </p>
               </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TourDetail;