import React, { useState, useEffect, Suspense, lazy } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import { supabase } from './lib/supabaseClient';
import { Session } from '@supabase/supabase-js';
import { Loader2, Sparkles } from 'lucide-react';
import { Vehicle, Tour } from './types';

// Route Level Lazy Loading
const VehicleList = lazy(() => import('./components/VehicleList'));
const TourList = lazy(() => import('./components/TourList'));
const TourDetail = lazy(() => import('./components/TourDetail'));
const RateList = lazy(() => import('./components/RateList'));
const TermsOfService = lazy(() => import('./components/TermsOfService'));
const PrivacyPolicy = lazy(() => import('./components/PrivacyPolicy'));
const BookingPolicy = lazy(() => import('./components/BookingPolicy'));
const Concierge = lazy(() => import('./components/Concierge'));
const Login = lazy(() => import('./components/Login'));
const Register = lazy(() => import('./components/Register'));
const Account = lazy(() => import('./components/Account'));
const AboutUs = lazy(() => import('./components/AboutUs'));
const FAQ = lazy(() => import('./components/FAQ'));

// Feature Level Lazy Loading
const HomeBody = lazy(() => import('./components/HomeBody'));
const AIAssistant = lazy(() => import('./components/AIAssistant'));
const BookingModal = lazy(() => import('./components/BookingModal'));
const Statistics = lazy(() => import('./components/Statistics'));

const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-stone-50">
    <div className="flex flex-col items-center">
      <Loader2 className="h-8 w-8 text-amber-700 animate-spin mb-4" />
      <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-stone-400">Loading Excellence</p>
    </div>
  </div>
);

function App() {
  const [activePage, setActivePage] = useState<string>('home');
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [selectedTourId, setSelectedTourId] = useState<string | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [recommendedVehicleIds, setRecommendedVehicleIds] = useState<string[]>([]);
  const [recommendedTourIds, setRecommendedTourIds] = useState<string[]>([]);
  const [scrolled, setScrolled] = useState(false);
  const [session, setSession] = useState<Session | null>(null);
  const [loadAIAssistant, setLoadAIAssistant] = useState(false);

  // Interaction-based GTM Loading
  useEffect(() => {
    let gtmLoaded = false;
    const loadGTM = () => {
      if (gtmLoaded) return;
      gtmLoaded = true;
      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://www.googletagmanager.com/gtag/js?id=G-3J3PHXYMSJ';
      document.head.appendChild(script);
      script.onload = () => {
        // @ts-ignore
        window.dataLayer = window.dataLayer || [];
        // @ts-ignore
        function gtag(){window.dataLayer.push(arguments);}
        // @ts-ignore
        gtag('js', new Date());
        // @ts-ignore
        gtag('config', 'G-3J3PHXYMSJ');
      };
      
      window.removeEventListener('scroll', loadGTM);
      window.removeEventListener('mousemove', loadGTM);
      window.removeEventListener('touchstart', loadGTM);
    };

    window.addEventListener('scroll', loadGTM, { passive: true });
    window.addEventListener('mousemove', loadGTM, { passive: true });
    window.addEventListener('touchstart', loadGTM, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', loadGTM);
      window.removeEventListener('mousemove', loadGTM);
      window.removeEventListener('touchstart', loadGTM);
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activePage, selectedTourId]);

  useEffect(() => {
    const handleLocationChange = () => {
      const path = window.location.pathname.replace(/^\/|\/$/g, '') || 'home';
      const validPages = ['home', 'listing', 'tours', 'rates', 'about', 'terms', 'privacy', 'booking-policy', 'concierge', 'login', 'register', 'account', 'faq'];
      
      if (validPages.includes(path)) {
        setActivePage(path);
      } else if (path.startsWith('tours/')) {
        const tourId = path.split('/')[1];
        setSelectedTourId(tourId);
        setActivePage('tour-detail');
      }
    };

    window.addEventListener('popstate', handleLocationChange);
    handleLocationChange();

    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const titles: Record<string, string> = {
      home: 'Best Car Rental in Nepal | Hire SUV, Van & Luxury Cars in Kathmandu - ATVS',
      listing: 'Our Fleet | Car, Jeep & Van Rental Nepal - AnyTimeVehicleService',
      tours: 'Nepal Tour Packages | Jeep Tours & Travels Nepal - ATVS',
      'tour-detail': 'Tour Details | Nepal Adventure Packages - ATVS',
      rates: 'Vehicle Rental Rates Nepal 2024 | Car & Jeep Hire Costs',
      about: 'About Us | 20+ Years of Excellence in Nepal Vehicle Rental',
      terms: 'Terms of Service | ATVS Nepal Vehicle Hire',
      privacy: 'Privacy Policy | AnyTimeVehicleService Nepal',
      'booking-policy': 'Booking Policy | Vehicle Rental Guidelines Nepal',
      concierge: 'Concierge Services | Luxury Car & Jeep Service Nepal',
      login: 'Client Login | ATVS Vehicle Portal',
      register: 'Join ATVS | Premium Vehicle Rental Membership',
      account: 'Account Dashboard | My Rental Trips - ATVS',
      faq: 'FAQ | Vehicle Rental and Tour Questions Nepal - ATVS'
    };

    document.title = titles[activePage] || 'AnyTimeVehicleService | Vehicle Rental Nepal';

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    
    const path = window.location.pathname;
    canonical.setAttribute('href', `https://atvs.com.np${path === '/' ? '' : path}`);
  }, [activePage]);

  const handleNavigate = (page: string, tourId?: string) => {
    window.scrollTo(0, 0);
    setActivePage(page);
    
    const path = page === 'home' ? '/' : `/${page}`;
    const finalPath = (page === 'tour-detail' && tourId) ? `/tours/${tourId}` : path;
    window.history.pushState({}, '', finalPath);

    if (page !== 'tour-detail') {
      setSelectedTourId(null);
    }
    if (page === 'home' || page === 'listing') {
      setSelectedVehicle(null);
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
    setSelectedTourId(tour.id);
    handleNavigate('tour-detail', tour.id);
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

  if (activePage === 'login') return (
    <Suspense fallback={<PageLoader />}>
      <Login onNavigate={handleNavigate} />
    </Suspense>
  );

  if (activePage === 'register') return (
    <Suspense fallback={<PageLoader />}>
      <Register onNavigate={handleNavigate} />
    </Suspense>
  );

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-900">
      <Navbar onNavigate={handleNavigate} activePage={activePage} scrolled={scrolled} session={session} />
      
      <main>
        {activePage === 'home' && (
          <>
            <Hero onSearch={() => handleNavigate('listing')} />
            <Suspense fallback={null}>
              <HomeBody onSelectVehicle={handleSelectVehicle} onNavigate={handleNavigate} />
            </Suspense>
          </>
        )}

        <Suspense fallback={<PageLoader />}>
          {activePage === 'listing' && (
            <VehicleList 
              onSelectVehicle={handleSelectVehicle}
              recommendedIds={recommendedVehicleIds}
            />
          )}

          {activePage === 'tours' && (
            <TourList onSelectTour={handleSelectTour} />
          )}

          {activePage === 'tour-detail' && selectedTourId && (
            <TourDetail 
              tourId={selectedTourId} 
              onBack={() => handleNavigate('tours')} 
              onBook={() => {
                handleNavigate('concierge');
              }}
            />
          )}

          {activePage === 'rates' && <RateList />}
          {activePage === 'about' && <AboutUs standalone />}
          {activePage === 'faq' && <FAQ />}
          {activePage === 'account' && session && <Account session={session} onNavigate={handleNavigate} />}
          {activePage === 'terms' && <TermsOfService />}
          {activePage === 'privacy' && <PrivacyPolicy />}
          {activePage === 'booking-policy' && <BookingPolicy />}
          {activePage === 'concierge' && <Concierge />}
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Statistics />
      </Suspense>

      {!loadAIAssistant ? (
        <button
          onClick={() => setLoadAIAssistant(true)}
          onMouseEnter={() => setLoadAIAssistant(true)} 
          className="fixed bottom-8 right-8 z-50 p-4 shadow-2xl bg-stone-900 text-amber-500 hover:bg-black transition-all duration-300 border border-white/10"
        >
          <Sparkles className="h-6 w-6" />
        </button>
      ) : (
        <Suspense fallback={null}>
          <AIAssistant onRecommendation={handleRecommendation} />
        </Suspense>
      )}

      <Suspense fallback={null}>
        {selectedVehicle && (
          <BookingModal 
            vehicle={selectedVehicle} 
            isOpen={isBookingModalOpen} 
            onClose={() => { setIsBookingModalOpen(false); setSelectedVehicle(null); }}
            onSuccess={() => handleNavigate('account')}
          />
        )}
      </Suspense>

      <footer className="bg-stone-900 text-stone-200 py-16 mt-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="mb-6 inline-block">
                <div className="flex items-center">
                   <img 
                    src="https://res.cloudinary.com/dolg49ujj/image/upload/v1768555341/atvs_log_stp7ih.webp" 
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
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Support</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><button onClick={() => handleNavigate('faq')} className="hover:text-amber-500 transition-colors">FAQ</button></li>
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