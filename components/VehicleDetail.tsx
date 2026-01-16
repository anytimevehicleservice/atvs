import React from 'react';
import { Vehicle } from '../types';
import { ArrowLeft, Shield, Zap } from 'lucide-react';

interface VehicleDetailProps {
  vehicle: Vehicle;
  onBack: () => void;
}

const VehicleDetail: React.FC<VehicleDetailProps> = ({ vehicle, onBack }) => {
  return (
    <div className="pt-32 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <button 
        onClick={onBack}
        className="mb-8 flex items-center text-stone-500 hover:text-stone-900 transition-colors uppercase tracking-widest text-[10px] font-bold"
      >
        <ArrowLeft className="h-4 w-4 mr-2 text-amber-700" />
        Back to Collection
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left: Image */}
        <div className="lg:col-span-7">
          <div className="relative aspect-[16/10] overflow-hidden mb-8 bg-stone-100 border border-stone-100 shadow-sm group">
            <img 
              src={vehicle.imageUrl} 
              alt={`${vehicle.model}`} 
              className="w-full h-full object-cover transition-transform duration-[2000ms] hover:scale-105"
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <div className="bg-white p-8 border border-stone-100">
                <Shield className="h-8 w-8 text-amber-700 mb-4" />
                <h4 className="font-serif text-xl text-stone-900 mb-2">Premium Insurance</h4>
                <p className="text-sm text-stone-500 font-light leading-relaxed">Full coverage included for complete peace of mind during your journey across any terrain.</p>
             </div>
             <div className="bg-white p-8 border border-stone-100">
                <Zap className="h-8 w-8 text-amber-700 mb-4" />
                <h4 className="font-serif text-xl text-stone-900 mb-2">Concierge Service</h4>
                <p className="text-sm text-stone-500 font-light leading-relaxed">24/7 support and optional certified chauffeur service available upon request.</p>
             </div>
          </div>
        </div>

        {/* Right: Info & Booking */}
        <div className="lg:col-span-5">
          <div className="bg-white p-8 lg:p-12 border border-stone-200 sticky top-32">
            <div className="flex items-center space-x-4 mb-4">
              <span className="text-amber-700 text-[10px] font-bold uppercase tracking-[0.2em] bg-amber-50 px-3 py-1">
                {vehicle.category} Class
              </span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-serif text-stone-900 mb-8 leading-tight">
              <span className="block italic text-stone-600">{vehicle.model}</span>
            </h1>
            
            <div className="mb-10">
               <h3 className="font-black text-[10px] uppercase tracking-[0.2em] text-stone-400 mb-4">Available Configurations</h3>
               <div className="flex flex-wrap gap-2">
                 {vehicle.subCategories?.map((cat, idx) => (
                   <span key={idx} className="bg-stone-50 text-stone-800 border border-stone-200 px-4 py-2 text-xs font-bold uppercase tracking-widest">
                     {cat}
                   </span>
                 ))}
               </div>
            </div>

            <div className="bg-stone-900 text-white p-8 mb-8">
              <div className="flex justify-between items-end mb-2">
                <p className="text-[10px] text-stone-400 uppercase tracking-widest font-black">Daily Rate</p>
                <p className="text-2xl font-serif text-amber-500 italic">Contact for Quote</p>
              </div>
            </div>

            <button className="w-full bg-stone-900 text-white font-black uppercase tracking-[0.2em] py-6 text-[11px] hover:bg-amber-700 transition-all duration-500 shadow-xl shadow-stone-200">
              Request Booking
            </button>
            <p className="text-center text-[10px] text-stone-400 mt-6 font-bold uppercase tracking-widest">
              Verified Chauffeur Included • Sanitized Fleet
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleDetail;