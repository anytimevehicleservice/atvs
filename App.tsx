
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Services from './components/Services';
import BookingProcess from './components/BookingProcess';
import AboutUs from './components/AboutUs';
import CustomerSupport from './components/CustomerSupport';
import VehicleList from './components/VehicleList';
import TourList from './components/TourList';
import TourDetail from './components/TourDetail';
import AIAssistant from './components/AIAssistant';
import Team from './components/Team';
import TermsOfService from './components/TermsOfService';
import PrivacyPolicy from './components/PrivacyPolicy';
import BookingPolicy from './components/BookingPolicy';
import Concierge from './components/Concierge';
import Statistics from './components/Statistics';
import Login from './components/Login';
import Register from './components/Register';
import Account from './components/Account';
import BookingModal from './components/BookingModal';
import RateList from './components/RateList';
import { MOCK_VEHICLES, MOCK_TOURS } from './constants';
import { Vehicle, VehicleCategory, Tour } from './types';
import { supabase } from './lib/supabaseClient';

function App() {
  const [activePage, setActivePage] = useState<string>('home');
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [selectedTour, setSelectedTour] = useState<Tour | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [recommendedVehicleIds, setRecommendedVehicleIds] = useState<string[]>([]);
  const [recommendedTourIds, setRecommendedTourIds] = useState<string[]>([]);
  const [scrolled, setScrolled] = useState(false);
  const [session, setSession] = useState<any | null>(null);

  // Helper to safely update history without crashing in blob environments
  const safeUpdateHistory = (path: string, method: 'push' | 'replace' = 'push') => {
    try {
      // Browsers block history updates from blob: URLs to regular paths
      if (window.location.protocol === 'blob:') return;
      
      if (method === 'push') {
        window.history.pushState({}, '', path);
      } else {
        window.history.replaceState({}, '', path);
      }
    } catch (err) {
      console.warn("History API update skipped:", err);
    }
  };

  // Sync state with URL on initial load and back/forward navigation
  useEffect(() => {
    const handleLocationChange = () => {
      try {
        const path = window.location.pathname.replace(/^\/|\/$/g, '') || 'home';
        const validPages = ['home', 'listing', 'tours', 'rates', 'services', 'about', 'terms', 'privacy', 'booking-policy', 'concierge', 'login', 'register', 'account'];
        
        if (validPages.includes(path)) {
          setActivePage(path);
        } else if (path.startsWith('tours/')) {
          const tourId = path.split('/')[1];
          const tour = MOCK_TOURS.find(t => t.id === tourId);
          if (tour) {
            setSelectedTour(tour);
            setActivePage('tour-detail');
          } else {
            safeUpdateHistory('/', 'replace');
            setActivePage('home');
          }
        } else {
          safeUpdateHistory('/', 'replace');
          setActivePage('home');
        }
      } catch (err) {
        console.error("Navigation error:", err);
        safeUpdateHistory('/', 'replace');
        setActivePage('home');
      }
    };

    window.addEventListener('popstate', handleLocationChange);
    handleLocationChange();

    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  useEffect(() => {
    (supabase.auth as any).getSession().then(({ data: { session } }: any) => {
      setSession(session);
    }).catch((err: any) => {
      console.error("Supabase session fetch error:", err);
    });

    const {
      data: { subscription },
    } = (supabase.auth as any).onAuthStateChange((_event: any, session: any) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // SEO: Dynamic Page Titles, Meta Descriptions, and Canonical Tags
  useEffect(() => {
    const titles: Record<string, string> = {
      home: 'AnyTimeVehicleService | Vehicle Rental & Tours and Travels Nepal',
      listing: 'Our Fleet | Rent Cars, Vans, Hiaces, Jeeps & Buses in Nepal',
      tours: 'Signature Tours | Nepal Travel Packages & Day Trips',
      'tour-detail': selectedTour ? `${selectedTour.title} | ATVS Tours` : 'Tour Details | ATVS',
      rates: 'Rental Rates | Vehicle Hire Costs Nepal 2024',
      services: 'Tours & Travels | Airport Transfers & Car Hire Kathmandu',
      about: 'About Us | Premier Vehicle Rental & Travel Agency Kathmandu',
      terms: 'Terms of Service | ATVS Nepal',
      privacy: 'Privacy Policy | ATVS Nepal',
      'booking-policy': 'Booking Policy | ATVS Nepal',
      concierge: 'Concierge Services | Luxury Travel Nepal',
      login: 'Client Login | ATVS',
      register: 'Join ATVS Membership',
      account: 'Account Dashboard | ATVS'
    };

    const descriptions: Record<string, string> = {
      home: "AnyTimeVehicleService (ATVS) offers car hire in Kathmandu and signature tours like Manakamana Darshan and Nagarkot Day Trips.",
      listing: "Explore our fleet of luxury cars, vans, and buses for vehicle rental in Nepal.",
      tours: "Discover our signature Nepal tours. Pilgrimage to Manakamana or sunrise views in Nagarkot.",
      'tour-detail': selectedTour?.description || "Detailed itinerary for our curated Nepal travel packages.",
      rates: "Find transparent tourist vehicle rental rates in Nepal.",
      services: "Comprehensive tours and travels in Nepal. Specializing in pilgrimage and cultural journeys.",
      about: "ATVS is a premier tours and travels and vehicle rental agency in Kathmandu since 2002.",
      terms: "Read our Terms of Service for vehicle hire and tour packages in Nepal.",
      privacy: "Learn how ATVS protects your data.",
      'booking-policy': "Understand our booking requirements for renting vehicles in Nepal.",
      concierge: "Bespoke concierge and travel services in Nepal.",
      login: "Access your ATVS account.",
      register: "Create an ATVS account.",
      account: "Manage your profile and history."
    };

    document.title = titles[activePage] || 'AnyTimeVehicleService | Vehicle Rental Nepal';

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', descriptions[activePage] || descriptions['home']);
    }

    // Only set canonical if on production origin
    if (window.location.protocol !== 'blob:') {
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      const path = window.location.pathname;
      canonical.setAttribute('href', `https://atvs.com.np${path === '/' ? '' : path}`);
    }

  }, [activePage, selectedTour]);

  const handleNavigate = (page: string, tour?: Tour) => {
    try {
      setActivePage(page);
      
      const path = page === 'home' ? '/' : `/${page}`;
      const finalPath = (page === 'tour-detail' && tour) ? `/tours/${tour.id}` : path;
      safeUpdateHistory(finalPath, 'push');

      if (page !== 'tour-detail') {
        setSelectedTour(null);
      }
      if (page === 'home' || page === 'listing') {
        setSelectedVehicle(null);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error("Manual navigation error:", err);
    }
  };

  const handleSelectVehicle = (vehicle: Vehicle) => {
    if (!session) {
      handleNavigate('login');
      return;
    }
    setSelectedVehicle(vehicle);
    setIsBookingModalOpen(true);
  };

  const handleSelectTour = (tour: Tour) => {
    setSelectedTour(tour);
    handleNavigate('tour-detail', tour);
  };

  const handleRecommendation = (vIds: string[], tIds: string[]) => {
    setRecommendedVehicleIds(vIds);
    setRecommendedTourIds(tIds);
    if (tIds.length > 0) {
      handleNavigate('tours');
    } else if (vIds.length > 0) {
      handleNavigate('listing');
    }
  };

  if (activePage === 'login') return <Login onNavigate={handleNavigate} />;
  if (activePage === 'register') return <Register onNavigate={handleNavigate} />;

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-900">
      <Navbar onNavigate={handleNavigate} activePage={activePage} scrolled={scrolled} session={session} />
      
      <main>
        {activePage === 'home' && (
          <>
            <Hero onSearch={() => handleNavigate('listing')} />
            
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
              <div className="text-center mb-16">
                 <span className="text-amber-700 font-bold tracking-widest text-xs uppercase mb-2 block">Exclusive Collection</span>
                 <h2 className="text-4xl md:text-5xl font-serif font-medium text-stone-900 mb-6">Featured Fleet</h2>
                 <div className="w-24 h-0.5 bg-stone-300 mx-auto"></div>
              </div>
              <VehicleList vehicles={MOCK_VEHICLES} onSelectVehicle={handleSelectVehicle} viewOnly={true} />
            </section>

            <Features />
            <Services />
            <BookingProcess onNavigate={handleNavigate} />
            <AboutUs />
            <Team />
            <CustomerSupport />
          </>
        )}

        {activePage === 'listing' && (
          <VehicleList 
            vehicles={MOCK_VEHICLES} 
            onSelectVehicle={handleSelectVehicle}
            recommendedIds={recommendedVehicleIds}
          />
        )}

        {activePage === 'tours' && (
          <TourList onSelectTour={handleSelectTour} />
        )}

        {activePage === 'tour-detail' && selectedTour && (
          <TourDetail 
            tour={selectedTour} 
            onBack={() => handleNavigate('tours')} 
            onBook={() => {
              handleNavigate('concierge');
            }}
          />
        )}

        {activePage === 'rates' && <RateList />}
        {activePage === 'services' && (
          <>
            <Services />
            <BookingProcess onNavigate={handleNavigate} />
          </>
        )}
        {activePage === 'about' && (
          <>
            <AboutUs />
            <Team />
            <CustomerSupport />
          </>
        )}
        {activePage === 'account' && session && <Account session={session} onNavigate={handleNavigate} />}
        {activePage === 'terms' && <TermsOfService />}
        {activePage === 'privacy' && <PrivacyPolicy />}
        {activePage === 'booking-policy' && <BookingPolicy />}
        {activePage === 'concierge' && <Concierge />}
      </main>

      <Statistics />
      <AIAssistant onRecommendation={handleRecommendation} />

      {selectedVehicle && (
        <BookingModal 
          vehicle={selectedVehicle} 
          isOpen={isBookingModalOpen} 
          onClose={() => { setIsBookingModalOpen(false); setSelectedVehicle(null); }}
          onSuccess={() => handleNavigate('account')}
        />
      )}

      <footer className="bg-stone-900 text-stone-200 py-16 mt-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="mb-6 inline-block">
                <div className="flex items-center">
                   <img 
                    src="https://res.cloudinary.com/dolg49ujj/image/upload/v1766659933/atvs_log_stp7ih.png" 
                    alt="ATVS Logo" 
                    className="h-20 w-auto object-contain invert brightness-200" 
                   />
                </div>
            </div>
            <p className="text-stone-300 max-sm leading-relaxed font-normal">
              Elevating your journey with an exquisite fleet of premium vehicles. 
              Specializing in signature Nepal tours and high-quality travels in the Himalayas.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Explore</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><button onClick={() => handleNavigate('tours')} className="hover:text-amber-500 transition-colors">Nepal Tours</button></li>
              <li><button onClick={() => handleNavigate('listing')} className="hover:text-amber-500 transition-colors">Vehicle Fleet</button></li>
              <li><button onClick={() => handleNavigate('rates')} className="hover:text-amber-500 transition-colors">Rate List</button></li>
              <li><button onClick={() => handleNavigate('concierge')} className="hover:text-amber-500 transition-colors">Concierge</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Legal</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><button onClick={() => handleNavigate('booking-policy')} className="hover:text-amber-500 transition-colors">Booking Policy</button></li>
              <li><button onClick={() => handleNavigate('terms')} className="hover:text-amber-500 transition-colors">Terms of Service</button></li>
              <li><button onClick={() => handleNavigate('privacy')} className="hover:text-amber-500 transition-colors">Privacy Policy</button></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-stone-800 text-xs text-stone-400 text-center uppercase tracking-wider font-bold">
          &copy; 2024 ATVS. Est. 2002. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}

export default App;
