import React, { useMemo } from 'react';
import { Tour } from '../types';
import { MOCK_TOURS } from '../constants/tours';
import { ArrowLeft, MapPin, Calendar, Star, Info, Mountain, Compass, CheckCircle } from 'lucide-react';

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
      <div className="relative h-[75vh] min-h-[600px] overflow-hidden">
        <img 
          src={tour.imageUrl} 
          alt={tour.title} 
          className="w-full h-full object-cover scale-105"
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
           </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-16">
            <div className="bg-white p-10 md:p-16 shadow-2xl border border-stone-100">
               <p className="text-2xl md:text-3xl font-serif text-stone-900 font-medium leading-[1.6] mb-10 italic">
                 {tour.description}
               </p>
            </div>

            <div className="space-y-12">
              <h2 className="text-3xl font-serif text-stone-900 uppercase tracking-widest">Location Spotlight</h2>
              {tour.locationDetails.map((location, index) => (
                <div key={index} className="bg-white group border border-stone-100 shadow-sm p-10 md:p-12">
                  <h3 className="text-3xl font-serif text-stone-900 mb-6">{location.name}</h3>
                  <p className="text-lg text-stone-800 font-normal leading-relaxed">{location.description}</p>
                </div>
              ))}
            </div>

            <div className="bg-stone-900 p-12 md:p-20 text-white shadow-2xl">
               <h2 className="text-4xl font-serif mb-16">Tour Timeline</h2>
               <div className="space-y-0 border-l border-white/30 ml-4 relative z-10">
                 {tour.itinerary.map((item, idx) => (
                   <div key={idx} className="relative pb-16 pl-12 group last:pb-0">
                     <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-amber-500"></div>
                     <span className="text-amber-500 font-black uppercase tracking-[0.2em] text-[10px] block mb-4">{item.day}</span>
                     <p className="text-xl md:text-2xl text-white font-medium leading-relaxed">{item.activity}</p>
                   </div>
                 ))}
               </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-8">
            <div className="bg-white p-8 md:p-10 border border-stone-200 shadow-sm sticky top-32">
              <h3 className="text-xs font-black uppercase tracking-[0.3em] text-stone-600 mb-8 border-b border-stone-100 pb-4">Trip Highlights</h3>
              <div className="space-y-6">
                {tour.highlights.map((h, i) => (
                  <div key={i} className="flex items-start group">
                    <Star className="h-5 w-5 text-amber-700 mr-4 flex-shrink-0" />
                    <p className="text-xs font-bold uppercase tracking-widest text-stone-900 leading-snug">{h}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <button 
                  onClick={onBook}
                  className="w-full bg-amber-700 text-white py-4 text-xs font-black uppercase tracking-widest shadow-xl hover:bg-amber-800 transition-all"
                >
                  Book Experience
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TourDetail;