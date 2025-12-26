import React from 'react';
import { Menu, X, User, Phone } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import { Session } from '@supabase/supabase-js';

interface NavbarProps {
  onNavigate: (page: string) => void;
  activePage: string;
  scrolled?: boolean;
  session?: Session | null;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, activePage, scrolled, session }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  // Hide Navbar on Login/Register pages for a cleaner look
  if (activePage === 'login' || activePage === 'register') return null;

  const handleLogout = async () => {
    await supabase.auth.signOut();
    onNavigate('home');
  };

  const navItems = [
    { label: 'Home', value: 'home' },
    { label: 'Fleet', value: 'listing' },
    { label: 'Tours', value: 'tours' },
    { label: 'Rates', value: 'rates' },
    { label: 'Services', value: 'services' },
    { label: 'About', value: 'about' },
  ];

  // Determine if we should use the "light" navbar theme (white bg, dark text)
  const isLightNavbar = scrolled || isMenuOpen || activePage !== 'home';

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isLightNavbar
          ? 'bg-white/95 backdrop-blur-md text-stone-900 shadow-sm border-b border-stone-100' 
          : 'bg-transparent text-white border-transparent'
      }`}
    >
      {/* Announcement Bar */}
      <div className="bg-stone-950 py-2 border-b border-stone-800/50 overflow-hidden relative">
        <div className="max-w-7xl mx-auto flex justify-center items-center">
          <p className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] flex items-center animate-shimmer mobile-marquee px-4">
            <span className="whitespace-nowrap flex items-center">
              ANY TIME VEHICLE SERVICE , For Enquiry OR BOOKING :- +977 9851026024, +977 9841157765, +977 9709999099
            </span>
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div 
            className="flex items-center cursor-pointer py-1" 
            onClick={() => onNavigate('home')}
          >
            <img 
              src="https://res.cloudinary.com/dolg49ujj/image/upload/v1766659933/atvs_log_stp7ih.png" 
              alt="ATVS Logo" 
              className={`h-18 w-auto object-contain transition-all duration-500 ${
                isLightNavbar ? '' : 'invert brightness-200'
              }`}
              style={{ height: '72px' }}
            />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-10">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => onNavigate(item.value)}
                className={`text-xs font-bold uppercase tracking-widest relative group py-2`}
              >
                <span className={`transition-colors duration-300 ${
                    activePage === item.value || (activePage === 'tour-detail' && item.value === 'tours')
                        ? 'text-amber-700' 
                        : (isLightNavbar ? 'text-stone-600 hover:text-stone-900' : 'text-white/80 hover:text-white')
                }`}>
                    {item.label}
                </span>
                <span className={`absolute bottom-0 left-0 w-full h-0.5 transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${
                    isLightNavbar ? 'bg-amber-700' : 'bg-white'
                } ${activePage === item.value || (activePage === 'tour-detail' && item.value === 'tours') ? 'scale-x-100' : ''}`}></span>
              </button>
            ))}
            
            {session ? (
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => onNavigate('account')}
                  className={`flex items-center space-x-2 text-xs font-bold uppercase tracking-widest hover:text-amber-700 transition-colors ${
                      isLightNavbar ? 'text-stone-900' : 'text-white'
                  }`}
                >
                  <User className="h-4 w-4" />
                  <span>Account</span>
                </button>
                <button 
                  onClick={handleLogout}
                  className={`px-6 py-2.5 text-xs font-bold uppercase tracking-widest rounded-none border transition-all duration-300 ${
                    isLightNavbar
                        ? 'border-stone-900 text-stone-900 hover:bg-stone-900 hover:text-white' 
                        : 'border-white text-white hover:bg-white hover:text-stone-900'
                  }`}
                >
                  Logout
                </button>
              </div>
            ) : (
              <button 
                onClick={() => onNavigate('login')}
                className={`px-6 py-2.5 text-xs font-bold uppercase tracking-widest rounded-none border transition-all duration-300 ${
                   isLightNavbar
                      ? 'border-stone-900 text-stone-900 hover:bg-stone-900 hover:text-white' 
                      : 'border-white text-white hover:bg-white hover:text-stone-900'
              }`}>
                Login
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`focus:outline-none ${isLightNavbar ? 'text-stone-900' : 'text-white'}`}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-stone-200">
          <div className="px-4 pt-4 pb-6 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => {
                  onNavigate(item.value);
                  setIsMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-4 text-sm font-bold uppercase tracking-widest border-l-2 ${
                  activePage === item.value || (activePage === 'tour-detail' && item.value === 'tours')
                    ? 'border-amber-700 bg-stone-50 text-amber-900'
                    : 'border-transparent text-stone-600 hover:bg-stone-50 hover:text-stone-900'
                }`}
              >
                {item.label}
              </button>
            ))}
            {session ? (
              <>
                 <button 
                    onClick={() => {
                      onNavigate('account');
                      setIsMenuOpen(false);
                    }}
                    className="block w-full text-left px-4 py-4 text-sm font-bold uppercase tracking-widest text-stone-600 hover:bg-stone-50 hover:text-stone-900 border-l-2 border-transparent"
                  >
                    My Account
                  </button>
                  <button 
                    onClick={() => {
                      handleLogout();
                      setIsMenuOpen(false);
                    }}
                    className="block w-full text-left px-4 py-4 text-sm font-bold uppercase tracking-widest text-red-600 hover:bg-red-50 border-l-2 border-transparent"
                  >
                    Logout
                  </button>
              </>
            ) : (
              <button 
                onClick={() => {
                  onNavigate('login');
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-4 text-sm font-bold uppercase tracking-widest text-stone-600 hover:bg-stone-50 hover:text-stone-900 border-l-2 border-transparent"
              >
                Login
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;