
import React, { useState, useMemo } from 'react';
import { useMenu } from '../contexts/MenuContext';
import { GalleryImage } from '../types';

export const Gallery: React.FC = () => {
  const { gallery, isLoading } = useMenu();
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = useMemo(() => {
    const cats = ['All', ...new Set(gallery.map(img => img.category))];
    return cats;
  }, [gallery]);

  const filteredGallery = useMemo(() => {
    if (activeFilter === 'All') return gallery;
    return gallery.filter(img => img.category === activeFilter);
  }, [gallery, activeFilter]);

  const PhotoSkeleton = () => (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[160px] md:auto-rows-[240px] animate-pulse">
      <div className="col-span-2 row-span-2 bg-[#003049]/5 rounded-[2.5rem]"></div>
      <div className="col-span-2 row-span-1 bg-[#fcbf49]/5 rounded-[2.5rem]"></div>
      <div className="col-span-1 row-span-1 bg-[#d62828]/5 rounded-[2.5rem]"></div>
      <div className="col-span-1 row-span-1 bg-[#003049]/5 rounded-[2.5rem]"></div>
    </div>
  );

  return (
    <section className="py-24 px-6 bg-white overflow-hidden relative" id="gallery">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-10">
          <div className="space-y-4 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3">
              <span className="w-8 h-1 bg-[#d62828] rounded-full"></span>
              <span className="text-xs font-black uppercase tracking-[0.3em] text-[#d62828]">Visual History</span>
            </div>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-display font-extrabold text-[#003049] leading-none">
              Snapshots from <br /> <span className="text-[#fcbf49]">The Counter.</span>
            </h2>
            <p className="max-w-md text-[#64748b] font-medium text-lg leading-relaxed italic mx-auto md:mx-0">
              "A picture is worth a thousand bites. Here's a look at what's cooking today at Stockmen's."
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center md:justify-end gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                  activeFilter === cat 
                  ? 'bg-[#003049] text-white shadow-lg' 
                  : 'bg-[#fdfaf5] text-[#003049]/40 hover:text-[#003049] hover:bg-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {isLoading ? (
          <PhotoSkeleton />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[160px] md:auto-rows-[240px]">
            {filteredGallery.map((photo) => (
              <div 
                key={photo.id}
                onClick={() => setSelectedImage(photo)}
                className={`relative rounded-[2.5rem] overflow-hidden group cursor-pointer shadow-lg transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 animate-in fade-in zoom-in-95 ${
                  photo.size === 'large' ? 'col-span-2 row-span-2' : 
                  photo.size === 'medium' ? 'col-span-2 row-span-1' : 'col-span-1 row-span-1'
                }`}
              >
                <img 
                  src={photo.url} 
                  alt={photo.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  onLoad={(e) => (e.currentTarget.style.opacity = '1')}
                  style={{ opacity: 0, transition: 'opacity 0.5s ease-in' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#003049]/90 via-[#003049]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <span className="text-[#fcbf49] text-[10px] font-black uppercase tracking-[0.2em] mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{photo.category}</span>
                  <h4 className="text-white font-display font-extrabold text-2xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">{photo.title}</h4>
                </div>
                <div className="absolute top-6 right-6 w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-500 scale-50 group-hover:scale-100 shadow-xl border border-white/20">
                  <i className="fas fa-expand-alt"></i>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-20 flex flex-col items-center gap-6">
           <div className="inline-flex items-center gap-4 px-8 py-4 bg-[#fdfaf5] border-2 border-dashed border-[#eae2b7] rounded-[2rem] animate-pulse">
              <i className="fab fa-instagram text-[#d62828] text-2xl"></i>
              <span className="font-bold text-[#003049]">Tag us for a chance to be featured <span className="text-[#d62828]">#StockmensXDinner</span></span>
           </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-10 bg-[#003049]/95 backdrop-blur-xl animate-in fade-in duration-300">
          <button 
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 md:top-10 md:right-10 w-14 h-14 bg-white/10 text-white rounded-full flex items-center justify-center hover:bg-[#d62828] transition-colors z-[210]"
          >
            <i className="fas fa-times text-2xl"></i>
          </button>
          
          <div className="relative max-w-5xl w-full h-full flex flex-col md:flex-row bg-white rounded-[3rem] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-500">
            <div className="flex-1 bg-black relative">
              <img 
                src={selectedImage.url} 
                alt={selectedImage.title} 
                className="w-full h-full object-contain"
              />
            </div>
            <div className="w-full md:w-80 p-10 flex flex-col justify-center gap-6 bg-white">
              <div className="space-y-2">
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#d62828]">{selectedImage.category}</span>
                <h3 className="text-4xl font-display font-black text-[#003049] leading-tight">{selectedImage.title}</h3>
              </div>
              <div className="h-1 w-12 bg-[#fcbf49] rounded-full"></div>
              <p className="text-[#64748b] font-medium leading-relaxed italic">
                "Capturing the authentic spirit of South St. Paul one snapshot at a time."
              </p>
              <div className="pt-8">
                <button 
                  onClick={() => setSelectedImage(null)}
                  className="btn-family w-full py-4 uppercase tracking-widest text-xs"
                >
                  Close View
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
