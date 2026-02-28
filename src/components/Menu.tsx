import React, { useState, useMemo, useEffect, memo } from 'react';
import { useMenu } from '../contexts/MenuContext';

const MenuItemCard = memo(({ item, variant = "default" }: { item: any, variant?: "default" | "dark" | "pill" | "glass" }) => {
  if (variant === "dark") {
    return (
      <div className="bg-white/5 p-8 rounded-[3rem] border border-white/10 hover:border-[#fcbf49] transition-all group/item shadow-inner">
        <h4 className="text-2xl font-display font-extrabold text-[#fcbf49] mb-3 group-hover/item:scale-105 transition-transform origin-left drop-shadow-sm">{item.name}</h4>
        <p className="text-sm font-bold text-white leading-relaxed italic">"{item.description}"</p>
      </div>
    );
  }

  if (variant === "pill") {
    return (
      <div className="group py-4 border-b border-white/20 hover:border-[#fcbf49] transition-all cursor-default">
        <h4 className="font-display font-bold text-2xl text-white group-hover:text-[#fcbf49] transition-colors drop-shadow-md">{item.name}</h4>
        <p className="text-xs font-black text-white/90 uppercase tracking-widest mt-1 leading-relaxed">{item.description}</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-8 rounded-[2.5rem] shadow-sm hover:shadow-xl hover:border-[#fcbf49] border-2 border-white transition-all duration-300 group">
      <h4 className="text-xl font-display font-extrabold text-[#003049] leading-tight group-hover:text-[#d62828] transition-colors mb-3">{item.name}</h4>
      <p className="text-sm font-bold text-[#475569] leading-relaxed italic">"{item.description}"</p>
    </div>
  );
});

export const Menu: React.FC = () => {
  const { items, isLoading: globalLoading } = useMenu();
  const [searchQuery, setSearchQuery] = useState('');
  const [localLoading, setLocalLoading] = useState(false);

  const priceFreeItems = useMemo(() => {
    const stripPrice = (text: string) => {
      if (!text) return '';
      return text.replace(/(?:-\s*)?[$£€]\s*\d+(?:\.\d{1,2})?/g, '').trim();
    };
    return items.map(item => ({
      ...item,
      name: stripPrice(item.name),
      description: stripPrice(item.description)
    }));
  }, [items]);

  useEffect(() => {
    if (searchQuery) {
      setLocalLoading(true);
      const timer = setTimeout(() => setLocalLoading(false), 300);
      return () => clearTimeout(timer);
    }
  }, [searchQuery]);

  const filteredItems = useMemo(() => {
    const query = searchQuery.toLowerCase();
    return priceFreeItems.filter(item => 
      item.name.toLowerCase().includes(query) || 
      item.description.toLowerCase().includes(query)
    );
  }, [searchQuery, priceFreeItems]);

  const segments = useMemo(() => {
    return {
      legends: filteredItems.filter(item => item.tags?.includes('Legend')),
      omelettes: filteredItems.filter(item => item.tags?.includes('Omelette') || item.name.toLowerCase().includes('omelette')),
      breakfast: filteredItems.filter(item => item.category === 'Breakfast' && !item.tags?.includes('Omelette') && !item.name.toLowerCase().includes('omelette')),
      cakes: filteredItems.filter(item => item.tags?.includes('Cakes') || item.name.toLowerCase().includes('cake') || item.name.toLowerCase().includes('pancake')),
      frenchToast: filteredItems.filter(item => item.tags?.includes('French Toast') || item.name.toLowerCase().includes('french toast')),
      burgers: filteredItems.filter(item => item.category === 'Burgers' || item.tags?.includes('Burger')),
      sandwiches: filteredItems.filter(item => item.category === 'Sandwiches' || item.tags?.includes('Sandwich')),
      mains: filteredItems.filter(item => ['Lunch', 'Dinner', 'Entrees', 'Entrées'].includes(item.category) && !item.tags?.includes('Legend')),
      sweetTreats: filteredItems.filter(item => ['Desserts', 'Shakes'].includes(item.category) || item.tags?.includes('Sweet Treats')),
      sides: filteredItems.filter(item => (item.category === 'Sides' || item.tags?.includes('Side')) && item.category !== 'Drinks' && !item.tags?.includes('Beverage')),
      beverages: filteredItems.filter(item => (item.category === 'Drinks' || item.tags?.includes('Beverage')) && item.category !== 'Sides' && !item.tags?.includes('Side'))
    };
  }, [filteredItems]);

  const sectionStyle = { contentVisibility: 'auto' as const, containIntrinsicSize: '400px' };

  if (globalLoading || localLoading) return <div className="py-24 text-center font-bold">Kitchen is Warming Up...</div>;

  return (
    <section className="py-24 md:py-32 px-6 max-w-7xl mx-auto" id="menu" style={{ contain: 'paint' }}>
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-10">
        <h2 className="text-6xl md:text-8xl font-display font-black text-[#003049] leading-none">Our <span className="text-[#d62828]">Kitchen.</span></h2>
        <div className="max-w-md w-full">
          <input 
            type="text" 
            placeholder="Search the menu..." 
            value={searchQuery} 
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border-2 border-[#eae2b7] rounded-2xl py-4 px-6 font-bold text-[#003049] outline-none shadow-sm focus:border-[#fcbf49] transition-all"
          />
        </div>
      </div>

      <div className="space-y-24 md:space-y-32">
        {/* 1. LEGENDS */}
        {segments.legends.length > 0 && (
          <div style={sectionStyle} className="bg-[#001b2e] text-white rounded-[4rem] p-10 md:p-20 shadow-2xl border-b-8 border-[#fcbf49]">
            <h3 className="text-5xl md:text-7xl font-display font-black text-[#fcbf49] mb-12 uppercase drop-shadow-md">The Legends</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {segments.legends.map(item => <MenuItemCard key={item.id} item={item} variant="dark" />)}
            </div>
          </div>
        )}

        {/* 2. OMELETTES */}
        {segments.omelettes.length > 0 && (
          <div style={sectionStyle} className="bg-[#003049] text-white rounded-[3rem] p-8 md:p-16 shadow-xl border-b-[16px] border-[#fcbf49]">
            <h3 className="text-5xl md:text-7xl font-display font-black text-[#fcbf49] mb-4 uppercase">Omelettes</h3>
            <p className="text-white font-black mb-10 italic text-lg bg-[#fcbf49]/10 inline-block px-4 py-1 rounded-lg">All omelettes with cheese, served with toast.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 mb-10">
              {segments.omelettes.map(item => <MenuItemCard key={item.id} item={item} variant="pill" />)}
            </div>
            <div className="pt-6 border-t border-white/20 flex flex-wrap gap-4 text-sm font-black uppercase tracking-widest text-[#fcbf49]">
               <span className="bg-white/5 px-4 py-2 rounded-xl">Add Hashbrowns</span>
               <span className="bg-white/5 px-4 py-2 rounded-xl">Add O'Brian Hashbrowns</span>
            </div>
          </div>
        )}

        {/* 3. MORNING CLASSICS */}
        {segments.breakfast.length > 0 && (
          <div style={sectionStyle} className="bg-[#fefae0] rounded-[4rem] p-10 md:p-20 shadow-xl border-b-[16px] border-[#bc6c25]/30">
            <h3 className="text-5xl md:text-7xl font-display font-black text-[#283618] mb-12 uppercase text-center">Morning Classics</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {segments.breakfast.map(item => <MenuItemCard key={item.id} item={item} />)}
            </div>
          </div>
        )}

        {/* 4. CAKES & FRENCH TOAST COMBINED */}
        {(segments.cakes.length > 0 || segments.frenchToast.length > 0) && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {segments.cakes.length > 0 && (
              <div style={sectionStyle} className="bg-[#fcbf49] rounded-[3.5rem] p-10 shadow-xl">
                <h3 className="text-5xl font-display font-black text-[#003049] mb-8 uppercase">Cakes</h3>
                <div className="space-y-6">
                  {segments.cakes.map(item => <MenuItemCard key={item.id} item={item} />)}
                </div>
              </div>
            )}
            {segments.frenchToast.length > 0 && (
              <div style={sectionStyle} className="bg-[#d62828] rounded-[3.5rem] p-10 text-white shadow-xl">
                <h3 className="text-5xl font-display font-black text-white mb-8 uppercase">French Toast</h3>
                <div className="space-y-6">
                  {segments.frenchToast.map(item => <MenuItemCard key={item.id} item={item} variant="dark" />)}
                </div>
              </div>
            )}
          </div>
        )}

        {/* 5. BURGERS */}
        {segments.burgers.length > 0 && (
          <div style={sectionStyle} className="bg-[#fcbf49] rounded-[3rem] p-10 shadow-xl border-l-[16px] border-[#d62828]">
            <h3 className="text-5xl md:text-7xl font-display font-black text-[#003049] mb-4 uppercase">Burgers</h3>
            <p className="text-[#003049] font-black mb-10 italic text-lg">All burgers are served with your choice of hashbrowns or fries.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {segments.burgers.map(item => <MenuItemCard key={item.id} item={item} />)}
            </div>
          </div>
        )}

        {/* 6. SANDWICHES */}
        {segments.sandwiches.length > 0 && (
          <div style={sectionStyle} className="bg-[#eae2b7] rounded-[4rem] p-10 md:p-20 shadow-xl border-b-[16px] border-[#003049]/20">
            <h3 className="text-4xl sm:text-5xl md:text-7xl font-display font-black text-[#003049] mb-4 uppercase text-center break-words">Sandwiches</h3>
            <p className="text-[#003049] font-black mb-12 italic text-center text-lg">All sandwiches are served with your choice of hashbrowns or fries.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {segments.sandwiches.map(item => <MenuItemCard key={item.id} item={item} />)}
            </div>
          </div>
        )}

        {/* 7. MAIN PLATES (Lunch/Dinner) */}
        {segments.mains.length > 0 && (
          <div style={sectionStyle} className="bg-[#d62828] text-white rounded-[4rem] p-10 md:p-20 shadow-2xl">
            <h3 className="text-5xl md:text-7xl font-display font-black text-white mb-12 uppercase text-center">Main Plates</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {segments.mains.map(item => <MenuItemCard key={item.id} item={item} variant="dark" />)}
            </div>
          </div>
        )}

        {/* 8. ON THE SIDE */}
        {segments.sides.length > 0 && (
          <div style={sectionStyle} className="bg-[#003049] text-white rounded-[4rem] p-10 md:p-20 shadow-2xl border-b-[16px] border-[#d62828]">
            <h3 className="text-5xl md:text-7xl font-display font-black text-[#fcbf49] mb-12 uppercase text-center">On The Side</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
              {segments.sides.map(item => (
                <div key={item.id} className="bg-white/5 p-6 rounded-[2rem] border border-white/10 text-center">
                  <h5 className="font-bold text-white">{item.name}</h5>
                  <p className="text-[10px] font-black uppercase text-white/50 tracking-widest mt-2">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 9. SWEET TREATS */}
        {segments.sweetTreats.length > 0 && (
          <div style={sectionStyle} className="bg-[#003049] text-white rounded-[4rem] p-10 md:p-20 shadow-2xl">
            <h3 className="text-5xl md:text-7xl font-display font-black text-[#fcbf49] mb-12 uppercase text-center">Sweet Treats</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
              {segments.sweetTreats.map(item => (
                <div key={item.id} className="bg-white/5 p-8 rounded-[3rem] border border-white/10 flex items-center gap-6">
                  <div className="w-16 h-16 rounded-2xl bg-[#fcbf49] text-[#003049] flex items-center justify-center text-2xl shadow-lg"><i className="fas fa-ice-cream"></i></div>
                  <div>
                    <h4 className="text-2xl font-display font-black text-[#fcbf49] drop-shadow-sm">{item.name}</h4>
                    <p className="text-sm font-bold text-white/70 italic">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 10. COLD & HOT BEVERAGES */}
        <div style={sectionStyle} className="bg-[#fcbf49] rounded-[4rem] p-10 md:p-20 shadow-xl border-b-[16px] border-[#003049]/10">
          <h3 className="text-6xl md:text-7xl font-display font-black text-[#003049] uppercase mb-12">Cold & Hot</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { id: 'hc1', name: 'Hot Coffee', description: 'Fresh local roast' },
              { id: 'hc2', name: 'Hot Tea', description: 'Assorted herbal and black teas' },
              { id: 'hc3', name: 'Hot Chocolate', description: 'Rich cocoa with cream' },
              { id: 'hc4', name: 'Milk', description: 'Cold and refreshing' },
              { id: 'hc5', name: 'Juice', description: 'Orange, Apple, or Cranberry' },
              { id: 'hc6', name: 'Soft Drinks', description: 'Assorted fountain sodas' },
              ...segments.beverages
            ].map(item => (
              <div key={item.id} className="bg-white/80 p-6 rounded-[2.5rem] border border-white hover:bg-white transition-all shadow-sm">
                <h4 className="text-xl font-display font-extrabold text-[#003049] mb-2">{item.name}</h4>
                <p className="text-sm font-bold text-[#003049]/70 italic">"{item.description}"</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};