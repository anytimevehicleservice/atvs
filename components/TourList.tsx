import React from 'react';
import { MOCK_TOURS } from '../constants';
import TourCard from './TourCard';
import { Tour } from '../types';

interface TourListProps {
  onSelectTour: (tour: Tour) => void;
}

const TourList: React.FC<TourListProps> = ({ onSelectTour }) => {
  return (
    <div className="pt-32 pb-24 bg-stone-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20 animate-fade-in-up">
          <span className="text-amber-700 font-bold tracking-widest text-xs uppercase mb-2 block">Our Curated Experiences</span>
          <h1 className="text-5xl md:text-7xl font-serif text-stone-900 mb-8 leading-tight">
            Nepal <span className="italic">Adventures</span>
          </h1>
          <div className="w-24 h-1 bg-amber-700 mx-auto mb-8"></div>
          <p className="text-xl text-stone-800 font-medium max-w-3xl mx-auto leading-relaxed">
            From spiritual pilgrimages to panoramic mountain vistas, explore our signature one-day travel packages across the valley and beyond.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto animate-fade-in-up animation-delay-200">
          {MOCK_TOURS.map(tour => (
            <TourCard key={tour.id} tour={tour} onSelect={onSelectTour} />
          ))}
        </div>
        
        <div className="mt-20 p-12 bg-stone-900 text-white text-center border-t-4 border-amber-600 animate-fade-in-up animation-delay-400">
            <h2 className="text-3xl font-serif mb-6">Looking for Customization?</h2>
            <p className="text-stone-300 font-light mb-8 max-w-2xl mx-auto">
                We can tailor any of our itineraries to fit your schedule, group size, or specific interests. Whether it's an overnight stay in Nagarkot or a private pooja in Manakamana, we make it happen.
            </p>
            <button className="px-8 py-4 bg-amber-600 text-white text-xs font-bold uppercase tracking-widest hover:bg-amber-700 transition-colors">
                Contact Concierge Team
            </button>
        </div>
      </div>
    </div>
  );
};

export default TourList;