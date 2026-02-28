import React from 'react';
import { useMenu } from '../contexts/MenuContext';

export const Hero: React.FC<{ onExplore: () => void }> = ({ onExplore }) => {
  const { content } = useMenu();

  return (
    <section id="home" className="relative min-h-[90vh] lg:min-h-screen flex items-center px-6 pt-24 lg:pt-20 overflow-hidden">
      <div className="absolute inset-0 hero-pattern opacity-40 pointer-events-none"></div>
      
      {/* FIX 1: Performance-optimized background blurs (md:animate-pulse) */}
      <div className="absolute top-20 right-[10%] w-64 h-64 bg-[#fcbf49]/10 rounded-full blur-3xl md:animate-pulse pointer-events-none"></div>
      <div className="absolute bottom-20 left-[5%] w-96 h-96 bg-[#d62828]/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">
        <div className="flex flex-col space-y-8 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#fcbf49]/15 border border-[#fcbf49]/30 rounded-full self-center lg:self-start backdrop-blur-sm animate-in fade-in slide-in-from-top-4 duration-700">
              <span className="flex h-2.5 w-2.5 rounded-full bg-[#d62828] md:animate-pulse"></span>
              <span className="text-[10px] md:text-xs font-black text-[#003049] uppercase tracking-widest">{content.announcement}</span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-extrabold text-[#003049] leading-[1.05] tracking-tight animate-in fade-in slide-in-from-left-8 duration-700 delay-100">
            {content.heroTitle.split(' ').map((word, i) => (
              <span key={i} className={word.toLowerCase() === 'feasts' || word.toLowerCase() === 'begin.' ? 'text-[#d62828]' : ''}>
                {word}{' '}
              </span>
            ))}
          </h1>
          <p className="text-lg md:text-xl text-[#64748b] max-w-lg font-medium leading-relaxed mx-auto lg:mx-0 animate-in fade-in slide-in-from-left-8 duration-700 delay-200">
            {content.heroSubtitle}
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start pt-4 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
            <button 
              onClick={onExplore}
              className="btn-family w-full sm:w-auto text-lg group"
            >
              Our Menu
              <i className="fas fa-chevron-right text-xs group-hover:translate-x-1 transition-transform"></i>
            </button>
            <button className="px-8 py-4 rounded-full font-bold text-[#003049] hover:bg-white shadow-sm hover:shadow-md transition-all flex items-center gap-2 group">
              Our Legacy 
              <i className="fas fa-history text-sm text-[#fcbf49]"></i>
            </button>
          </div>
        </div>

        <div className="relative flex justify-center lg:justify-end animate-in fade-in slide-in-from-right-12 duration-1000 delay-100">
          {/* FIX 2: Responsive Width Control to prevent horizontal overflow */}
          <div className="relative max-w-[85vw] sm:max-w-sm lg:max-w-md w-full">
            {/* FIX 3: Container background layers */}
            <div className="absolute -inset-6 bg-[#fcbf49] rounded-[4rem] rotate-3 opacity-10 md:animate-pulse pointer-events-none"></div>
            <div className="absolute -inset-3 bg-[#d62828] rounded-[4rem] -rotate-2 opacity-5 pointer-events-none"></div>
            
            {/* FIX 4: Image Container with optimized responsive borders */}
            <div className="relative rounded-[3.5rem] overflow-hidden shadow-2xl border-[8px] md:border-[12px] border-white aspect-[4/5] group">
              <img 
                src="https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&q=80&w=800" 
                alt="Trucker Burger" 
                decoding="async"
                loading="eager"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#003049]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* FIX 5: Desktop-only info card to save mobile space */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-6 rounded-[2rem] shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 hidden md:block">
                 <div className="flex justify-between items-center">
                    <div>
                       <div className="text-[10px] font-black text-[#d62828] uppercase tracking-[0.2em] mb-1">Stockmen's Signature</div>
                       <div className="text-xl md:text-2xl font-display font-extrabold text-[#003049]">Trucker Burger</div>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-[#fcbf49] flex items-center justify-center text-[#003049]">
                       <i className="fas fa-arrow-right"></i>
                    </div>
                 </div>
              </div>
            </div>

            {/* FIX 6: Floating Badge with restored animate-bounce animation */}
            <div className="absolute -top-4 -right-2 md:-top-8 md:-right-8 w-20 h-20 md:w-24 md:h-24 bg-[#fcbf49] rounded-full flex flex-col items-center justify-center text-[#003049] shadow-xl md:rotate-12 animate-bounce z-20 transition-all duration-300">
               <span className="text-[9px] md:text-[10px] font-black uppercase leading-none">Best</span>
               <span className="text-xl md:text-2xl font-display font-black">Value</span>
               <span className="text-[9px] md:text-[10px] font-black uppercase leading-none">In MN</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};