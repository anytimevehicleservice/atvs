import React from 'react';
import { Vehicle } from '../types';
import VehicleCard from './VehicleCard';
import { MOCK_VEHICLES } from '../constants';

interface VehicleListProps {
  vehicles?: Vehicle[];
  onSelectVehicle: (vehicle: Vehicle) => void;
  recommendedIds?: string[];
  viewOnly?: boolean;
}

const VehicleList: React.FC<VehicleListProps> = ({ vehicles = MOCK_VEHICLES, onSelectVehicle, recommendedIds = [], viewOnly = false }) => {
  
  // Sort recommended vehicles to the top if any
  const sortedVehicles = [...vehicles].sort((a, b) => {
    const isARec = recommendedIds.includes(a.id);
    const isBRec = recommendedIds.includes(b.id);
    if (isARec && !isBRec) return -1;
    if (!isARec && isBRec) return 1;
    return 0;
  });

  return (
    <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${viewOnly ? 'py-12' : 'pt-32 md:pt-48 pb-24'}`}>
       {!viewOnly && (
         <div className="mb-20 text-center opacity-0 animate-fade-in-up">
            <span className="text-amber-700 font-bold tracking-widest text-xs uppercase mb-3 block">Premium Fleet</span>
            <h1 className="text-5xl md:text-7xl font-serif text-stone-900 mb-6 leading-tight">
              Our <span className="italic">Collection</span>
            </h1>
            <div className="w-24 h-1 bg-amber-700 mx-auto mb-8"></div>
            <p className="text-xl text-stone-800 font-medium max-w-2xl mx-auto leading-relaxed">
              Explore our meticulously maintained fleet of high-quality vehicles, 
              from nimble sedans for city travel to rugged 4x4s for the Himalayan terrain.
            </p>
         </div>
       )}

      <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ${!viewOnly ? 'opacity-0 animate-fade-in-up animation-delay-200' : ''}`}>
        {sortedVehicles.map(vehicle => (
          <VehicleCard 
            key={vehicle.id} 
            vehicle={vehicle} 
            onSelect={onSelectVehicle}
            highlight={recommendedIds.includes(vehicle.id)}
          />
        ))}
      </div>
      
      {!viewOnly && (
        <div className="mt-24 p-12 bg-stone-900 text-white text-center border-t-4 border-amber-600 opacity-0 animate-fade-in-up animation-delay-400">
            <h2 className="text-3xl font-serif mb-6 uppercase tracking-widest">Premium Service Guaranteed</h2>
            <p className="text-stone-300 font-light mb-8 max-w-2xl mx-auto text-lg leading-relaxed">
                Every vehicle in our collection undergoes rigorous multi-point inspections and deep sanitization 
                before every journey. Our professional chauffeurs are certified for safety and local expertise.
            </p>
            <div className="flex flex-wrap justify-center gap-8 text-xs font-bold uppercase tracking-[0.2em] text-amber-500">
                <span>• Fully Insured</span>
                <span>• 24/7 Roadside Assistance</span>
                <span>• GPS Tracked</span>
                <span>• Climate Controlled</span>
            </div>
        </div>
      )}
    </div>
  );
};

export default VehicleList;