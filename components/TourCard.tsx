
import React from 'react';
import { Tour } from '../types';
import { MapPin, ArrowRight } from 'lucide-react';

interface TourCardProps {
  tour: Tour;
  onSelect: (tour: Tour) => void;
}

const TourCard: React.FC<TourCardProps> = ({ tour, onSelect }) => {
  return (
    <div className="group bg-white overflow-hidden border border-stone-100 shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col h-full">
      <div className="relative h-64 overflow-hidden bg-white flex items-center justify-center">
        <img 
          src={tour.imageUrl} 
          alt={tour.title} 
          className="w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-700"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-stone-900/5 group-hover:bg-transparent transition-colors"></div>
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-stone-900 shadow-md">
          {tour.duration}
        </div>
      </div>
      
      <div className="p-8 flex flex-col flex-grow">
        <div className="flex items-center text-amber-700 text-[10px] font-bold uppercase tracking-widest mb-3">
          <MapPin className="h-3 w-3 mr-1.5" />
          {tour.location}
        </div>
        
        <h3 className="text-2xl font-serif text-stone-900 mb-4 group-hover:text-amber-800 transition-colors">
          {tour.title}
        </h3>
        
        <p className="text-stone-700 font-normal text-sm leading-relaxed mb-6 line-clamp-3">
          {tour.description}
        </p>
        
        <div className="mt-auto pt-6 border-t border-stone-50 flex items-center justify-end">
           <button 
             onClick={() => onSelect(tour)}
             className="bg-stone-900 text-white px-6 py-3 hover:bg-amber-700 transition-colors flex items-center text-xs font-bold uppercase tracking-widest"
           >
              <span>View Details</span>
              <ArrowRight className="h-4 w-4 ml-2" />
           </button>
        </div>
      </div>
    </div>
  );
};

export default TourCard;
