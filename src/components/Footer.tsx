import React from 'react';
import { useMenu } from '../contexts/MenuContext';

interface FooterProps {
  onNavigate?: (section: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { hours = {}, content = {} } = useMenu() || {};

  const formatTime = (time: string) => {
    if (!time) return '';
    const [h, m] = time.split(':');
    const hNum = parseInt(h, 10);
    const ampm = hNum >= 12 ? 'PM' : 'AM';
    const displayH = hNum % 12 || 12;
    return `${displayH}:${m} ${ampm}`;
  };

  const hasHours = Object.keys(hours || {}).length > 0;

  return (
    <footer className="bg-[#001b2e] text-white pt-24 pb-12 border-t-[16px] border-[#fcbf49] relative overflow-hidden">
      {/* Decorative background icon */}
      <div className="absolute -bottom-24 -left-24 opacity-5 pointer-events-none">
        <i className="fas fa-utensils text-[30rem] text-[#fcbf49] rotate-12"></i>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-16">
          
          <div className="space-y-6">
            <h3 className="text-4xl font-display font-black text-[#fcbf49] tracking-tighter uppercase">Stockmen's</h3>
            <p className="text-white/60 font-medium leading-relaxed text-sm">
              {/* --- TYPESCRIPT FIX APPLIED HERE --- */}
              {(content as any)?.footerAbout || "Serving up hearty meals, warm smiles, and community roots since 1969. Your table is waiting."}
            </p>
          </div>

          <div className="space-y-6">
            <h4 className="text-sm font-black uppercase tracking-widest text-[#d62828]">Hours</h4>
            <ul className="space-y-3">
              {hasHours ? (
                Object.entries(hours || {}).map(([day, data]: [string, any]) => (
                  <li key={day} className="flex justify-between text-sm border-b border-white/10 pb-2">
                    <span className="font-bold text-white/80 capitalize">{day}</span>
                    <span className="text-[#fcbf49] font-medium">
                      {data?.isClosed ? 'Closed' : `${formatTime(data?.open)} - ${formatTime(data?.close)}`}
                    </span>
                  </li>
                ))
              ) : (
                <li className="flex justify-between text-sm border-b border-white/10 pb-2">
                  <span className="font-bold text-white/80 capitalize">Mon - Sun</span>
                  <span className="text-[#fcbf49] font-medium">7:00 AM - 7:00 PM</span>
                </li>
              )}
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-sm font-black uppercase tracking-widest text-[#d62828]">Location</h4>
            <div className="space-y-4 text-sm text-white/60 font-medium">
              <p className="flex items-start gap-3">
                <i className="fas fa-map-marker-alt text-[#fcbf49] mt-1"></i>
                <span>501 Farwell Ave<br/>South St. Paul, MN 55075</span>
              </p>
              <p className="flex items-center gap-3 hover:text-white transition-colors">
                <i className="fas fa-phone text-[#fcbf49]"></i>
                <a href="tel:+16514476985">(651) 447-6985</a>
              </p>
              <p className="flex items-center gap-3">
                <i className="fas fa-envelope text-[#fcbf49]"></i>
                <span>xdiner2@gmail.com</span>
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-sm font-black uppercase tracking-widest text-[#d62828]">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-[#fcbf49] hover:bg-[#fcbf49] hover:text-[#001b2e] transition-all"><i className="fab fa-facebook-f"></i></a>
              <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-[#fcbf49] hover:bg-[#fcbf49] hover:text-[#001b2e] transition-all"><i className="fab fa-instagram"></i></a>
              <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-[#fcbf49] hover:bg-[#fcbf49] hover:text-[#001b2e] transition-all"><i className="fab fa-twitter"></i></a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-bold text-white/40 uppercase tracking-widest">
          <p>&copy; {new Date().getFullYear()} Stockmen's Diner. All rights reserved.</p>
          
          <div className="flex items-center gap-4">
            <p className="lowercase text-[10px] tracking-normal text-white/20 font-medium">
              developed by <a href="mailto:sravankalpaka@gmail.com" className="hover:text-white/50 transition-colors duration-300">sravankalpaka@gmail.com</a>
            </p>
            
            {/* --- HIDDEN ADMIN LINK --- */}
            {onNavigate && (
              <button 
                onClick={() => onNavigate('admin')}
                className="lowercase text-[10px] text-white/10 hover:text-[#fcbf49] transition-colors border-l border-white/10 pl-4"
              >
                management
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};