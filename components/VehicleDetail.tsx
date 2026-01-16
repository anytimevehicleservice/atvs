import React from 'react';
import { Vehicle } from '../types';
import { ArrowLeft, Shield, Zap } from 'lucide-react';

interface VehicleDetailProps {
  vehicle: Vehicle;
  onBack: () => void;
}

const VehicleDetail: React.FC<VehicleDetailProps> = ({ vehicle, onBack }) => {
  return (
    <div className="pt-24 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <button 
        onClick={onBack}
        className="mb-8 flex items-center text-stone-500 hover:text-stone-900 transition-colors uppercase tracking-widest text-xs font-bold"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Collection
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left: Image */}
        <div className="lg:col-span-7">
          <div className="relative aspect-[16/10] overflow-hidden mb-8 bg-white border border-stone-100 p-6 flex items-center justify-center shadow-sm">
            <img 
              src={vehicle.imageUrl} 
              alt={`${vehicle.model}`} 
              className="max-w-full max-h-full object-contain"
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <div className="bg-white p-8 border border-stone-100">
                <Shield className="h-8 w-8 text-stone-900 mb-4" />
                <h4 className="font-serif text-lg text-stone-900 mb-2">Premium Insurance</h4>
                <p className="text-sm text-stone-500 font-light leading-relaxed">Full coverage included for complete peace of mind during your journey.</p>
             </div>
             <div className="bg-white p-8 border border-stone-100">
                <Zap className="h-8 w-8 text-stone-900 mb-4" />
                <h4 className="font-serif text-lg text-stone-900 mb-2">Concierge Service</h4>
                <p className="text-sm text-stone-500 font-light leading-relaxed">24/7 support and optional chauffeur service available upon request.</p>
             </div>
          </div>
        </div>

        {/* Right: Info & Booking */}
        <div className="lg:col-span-5">
          <div className="bg-white p-8 lg:p-10 border border-stone-200 sticky top-32">
            <div className="flex items-center space-x-4 mb-4">
              <span className="text-amber-700 text-xs font-bold uppercase tracking-widest">
                {vehicle.category}
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-serif text-stone-900 mb-6 leading-tight">
              <span className="block italic text-stone-600">{vehicle.model}</span>
            </h1>
            
            <div className="mb-8">
               <h3 className="font-serif text-lg text-stone-900 mb-4">Options</h3>
               <div className="flex flex-wrap gap-2">
                 {vehicle.subCategories?.map((cat, idx) => (
                   <span key={idx} className="bg-stone-100 text-stone-600 px-3 py-1 text-sm rounded-full">
                     {cat}
                   </span>
                 ))}
               </div>
            </div>

            <div className="bg-stone-50 p-6 mb-8 border border-stone-100">
              <div className="flex justify-between items-end mb-2">
                <p className="text-sm text-stone-500 uppercase tracking-widest">Daily Rate</p>
                <p className="text-xl font-serif text-stone-900">Contact for Price</p>
              </div>
            </div>

            <button className="w-full bg-stone-900 text-white font-bold uppercase tracking-widest py-5 hover:bg-amber-700 transition-colors duration-300">
              Request Booking
            </button>
            <p className="text-center text-xs text-stone-400 mt-4 font-light">
              Free cancellation up to 24h before pick-up.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleDetail;