import React, { useState, useEffect } from 'react';

const logoPath = "/logo.png"; 
const ORDER_URL = "https://www.doordash.com/store/xdiner-501-farwell-ave-south-saint-paul-37342094/84185546/?event_type=autocomplete&pickup=false"; // <-- REPLACE WITH YOUR REAL LINK

const PHONE_NUMBER = "6514553044";

// UPDATED: Points exactly to 501 Farwell Ave, South St. Paul
const MAPS_URL = "https://www.google.com/maps/dir/?api=1&destination=501+Farwell+Ave+South+St+Paul+MN+55075";

interface NavbarProps {
  onNavigate: (section: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', section: 'home' },
    { label: 'Our Menu', section: 'menu' },
    { label: 'Gallery', section: 'gallery' },
    { label: 'Contact', section: 'contact' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-[100] h-20 transition-colors duration-500 ease-in-out ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-[#fcbf49]/10' 
          : 'bg-[#003049]' 
      }`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-full">
          
          {/* LOGO */}
          <div className="flex justify-start items-center">
            <img 
              src={logoPath} 
              alt="Stockmen's Logo" 
              onClick={() => onNavigate('home')}
              className="cursor-pointer object-contain drop-shadow-2xl h-14 md:h-[76px] hover:scale-105 transition-transform duration-300" 
            />
          </div>

          {/* DESKTOP NAV LINKS */}
          <div className="hidden lg:flex items-center justify-center gap-2">
            {navItems.map((item) => (
              <button 
                key={item.section}
                onClick={() => onNavigate(item.section)} 
                className={`
                  px-6 py-2 rounded-full text-[11px] font-black uppercase tracking-[0.2em]
                  transition-all duration-300 hover:scale-105 active:scale-95
                  bg-[#003049] text-white border border-[#fcbf49]/20 hover:bg-[#d62828]
                  ${scrolled ? 'bg-[#003049]' : 'bg-[#00253a]'}
                `}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* MAIN BAR ACTIONS (RIGHT) */}
          <div className="flex items-center gap-4">
            
            {/* FIND YOUR RESTAURANT (Matches your image) */}
            <button 
              onClick={() => window.open(MAPS_URL, '_blank')}
              className="group hidden xl:flex items-center gap-2 transition-all duration-300"
            >
              <i className="fas fa-map-marker-alt text-[#d62828] text-2xl group-hover:scale-110 transition-transform"></i>
              <span className={`text-[16px] font-bold underline decoration-[2.5px] underline-offset-[6px] transition-colors ${
                scrolled ? 'text-[#005bb5]' : 'text-[#3b82f6]'
              } group-hover:text-[#d62828] group-hover:decoration-[#d62828]`}>
                Find Your Restaurant
              </span>
            </button>

            <button 
              onClick={() => window.open(ORDER_URL, '_blank')}
              className="px-6 py-2.5 bg-[#d62828] text-white font-black text-[12px] uppercase tracking-widest rounded-full shadow-xl hover:bg-[#001b2e] transition-colors"
            >
              Order Now
            </button>

            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden flex flex-col gap-1.5 p-2 ${scrolled ? 'text-[#003049]' : 'text-white'}`}
            >
              <span className="h-0.5 w-6 rounded bg-current"></span>
              <span className="h-0.5 w-6 rounded bg-current"></span>
              <span className="h-0.5 w-4 rounded bg-current self-end"></span>
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE MENU OVERLAY */}
      <div className={`lg:hidden fixed inset-0 z-[110] transition-all duration-500 ${isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}>
        <div className="absolute inset-0 bg-[#001b2e]/80 backdrop-blur-2xl" onClick={() => setIsMobileMenuOpen(false)}></div>
        
        <div className="relative h-full flex flex-col p-6 overflow-y-auto">
          <div className="flex items-center justify-between w-full mb-8">
            <img src={logoPath} alt="Logo" className="h-14 object-contain" />
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white border border-white/20"
            >
              <i className="fas fa-times text-lg"></i>
            </button>
          </div>

          {/* Location link in mobile menu */}
          <button 
            onClick={() => window.open(MAPS_URL, '_blank')}
            className="flex items-center justify-center gap-3 mb-10 p-5 bg-white/5 rounded-[2rem] border border-white/10 active:scale-95 transition-all"
          >
            <i className="fas fa-map-marker-alt text-[#d62828] text-2xl"></i>
            <span className="text-white font-bold text-lg underline decoration-[#3b82f6] decoration-2 underline-offset-4">
              Find Your Restaurant
            </span>
          </button>
          
          <div className="flex flex-col items-center w-full max-w-sm mx-auto gap-4">
            {navItems.map((item) => (
              <button 
                key={item.section} 
                onClick={() => { onNavigate(item.section); setIsMobileMenuOpen(false); }} 
                className="w-full py-4 px-10 rounded-full bg-gradient-to-b from-[#003049] to-[#001b2e] border-2 border-[#fcbf49] text-white font-black uppercase tracking-[0.2em] text-sm shadow-xl active:scale-95 transition-all"
              >
                {item.label}
              </button>
            ))}

            <a 
              href={`tel:${PHONE_NUMBER}`}
              className="w-full mt-4 py-5 bg-[#fcbf49] text-[#003049] rounded-full font-black text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-3 shadow-lg active:scale-95 transition-all"
            >
              <i className="fas fa-phone-alt"></i> (651) 455-3044
            </a>
          </div>
        </div>
      </div>
    </>
  );
};