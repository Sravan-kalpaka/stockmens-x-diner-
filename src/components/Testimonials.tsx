import React from 'react';
import { useMenu } from '../contexts/MenuContext';

export const Testimonials: React.FC = () => {
  const { testimonials, content } = useMenu();

  return (
    /* The ID here allows the Navbar link to work perfectly */
    <section id="testimonials" className="py-32 px-6 bg-[#003049] overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none hero-pattern"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-5xl md:text-7xl font-display font-extrabold text-white">
            {content.testimonialsHeadline}
          </h2>
          <p className="text-[#fcbf49] font-medium text-lg max-w-2xl mx-auto opacity-80">
            {content.testimonialsSubheadline}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div 
              key={t.id}
              className="bg-white/5 backdrop-blur-md p-10 rounded-[3rem] border border-white/10 hover:bg-white/10 transition-all group"
            >
              <div className="flex gap-1 text-[#fcbf49] mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <i key={i} className="fas fa-star text-xs"></i>
                ))}
              </div>
              <p className="text-white font-medium leading-relaxed italic mb-8">
                "{t.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#fcbf49] flex items-center justify-center text-[#003049] font-bold text-xl">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-white">{t.name}</h4>
                  <p className="text-[10px] uppercase font-bold tracking-widest text-[#fcbf49]">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};