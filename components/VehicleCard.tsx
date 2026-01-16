import React from 'react';
import { Vehicle } from '../types';
import { ArrowRight } from 'lucide-react';

interface VehicleCardProps {
  vehicle: Vehicle;
  onSelect: (vehicle: Vehicle) => void;
  highlight?: boolean;
}

const VehicleCard: React.FC<VehicleCardProps> = ({ vehicle, onSelect, highlight = false }) => {
  return (
    <div 
      className={`group bg-white rounded-none shadow-sm hover:shadow-xl transition-all duration-500 border border-stone-100 overflow-hidden flex flex-col h-full`}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-stone-100">
        <img 
          src={vehicle.imageUrl} 
          alt={`${vehicle.model}`} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000 grayscale-[10%] group-hover:grayscale-0"
          loading="lazy"
          decoding="async"
        />
        {highlight && (
           <div className="absolute top-4 left-4 bg-amber-600 text-white px-4 py-1 text-xs font-bold uppercase tracking-widest shadow-lg z-10">
           AI Pick
         </div>
        )}
        <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-transparent transition-colors duration-500" />
      </div>
      
      <div className="p-8 flex flex-col flex-grow text-center border-t border-stone-50">
        <div className="mb-2">
            <span className="text-[10px] font-bold text-amber-700 uppercase tracking-widest">{vehicle.category}</span>
        </div>
        <h3 className="text-2xl font-serif text-stone-900 mb-6 group-hover:text-amber-700 transition-colors">{vehicle.model}</h3>

        <div className="mt-auto">
            <button 
            onClick={() => onSelect(vehicle)}
            className="w-full bg-stone-900 text-white font-bold uppercase tracking-widest py-4 text-[10px] hover:bg-amber-700 transition-colors flex items-center justify-center group"
            >
            Book Now
            <ArrowRight className="ml-2 h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
        </div>
      </div>
    </div>
  );
};

export default VehicleCard;