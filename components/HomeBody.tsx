import React from 'react';
import VehicleList from './VehicleList';
import Features from './Features';
import Services from './Services';
import BookingProcess from './BookingProcess';
import AboutUs from './AboutUs';
import Team from './Team';
import CustomerSupport from './CustomerSupport';
import { MOCK_VEHICLES } from '../constants/vehicles';
import { Vehicle } from '../types';

interface HomeBodyProps {
  onSelectVehicle: (vehicle: Vehicle) => void;
  onNavigate: (page: string) => void;
}

const HomeBody: React.FC<HomeBodyProps> = ({ onSelectVehicle, onNavigate }) => {
  return (
    <>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
           <span className="text-amber-700 font-bold tracking-widest text-xs uppercase mb-2 block">Exclusive Collection</span>
           <h2 className="text-4xl md:text-5xl font-serif font-medium text-stone-900 mb-6">Featured Fleet</h2>
           <div className="w-24 h-0.5 bg-stone-300 mx-auto"></div>
        </div>
        <VehicleList vehicles={MOCK_VEHICLES} onSelectVehicle={onSelectVehicle} viewOnly={true} />
      </section>

      <Features />
      <Services />
      <BookingProcess onNavigate={onNavigate} />
      <AboutUs />
      <Team />
      <CustomerSupport />
    </>
  );
};

export default HomeBody;