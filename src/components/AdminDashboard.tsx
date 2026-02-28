import React, { useState } from 'react';
import { useMenu } from '../contexts/MenuContext';
import { MenuItem, DayHours, SiteContent, GalleryImage, Testimonial } from '../types';
import { signOut } from 'firebase/auth'; 
import { auth } from '../firebase'; 

type Tab = 'menu' | 'gallery' | 'hours' | 'content' | 'testimonials';

export const AdminDashboard: React.FC = () => {
  const { 
    items, hours, content, gallery, testimonials,
    addItem, updateItem, deleteItem, 
    updateHours, updateContent,
    addGalleryImage, deleteGalleryImage,
    addTestimonial, updateTestimonial, deleteTestimonial
  } = useMenu();
  
  // UI State
  const [activeTab, setActiveTab] = useState<Tab>('menu');
  const [isAdding, setIsAdding] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [saveStatus, setSaveStatus] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Form States
  const [menuForm, setMenuForm] = useState<Partial<MenuItem>>({
    name: '', description: '', price: 0, category: 'Lunch', image: '', tags: []
  });
  const [galleryForm, setGalleryForm] = useState<Partial<GalleryImage>>({
    title: '', category: 'Food', size: 'medium', url: ''
  });
  const [testimonialForm, setTestimonialForm] = useState<Partial<Testimonial>>({
    name: '', role: '', text: '', rating: 5
  });

  const notify = (msg: string) => {
    setSaveStatus(msg);
    setTimeout(() => setSaveStatus(null), 3000);
  };

  const performSave = async (callback: () => void) => {
    setIsSaving(true);
    await new Promise(r => setTimeout(r, 600)); // Simulate processing
    callback();
    setIsSaving(false);
    setIsAdding(false);
    setEditingItem(null);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, target: 'menu' | 'gallery') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        if (target === 'menu') {
          setMenuForm(prev => ({ ...prev, image: base64String }));
        } else {
          setGalleryForm(prev => ({ ...prev, url: base64String }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error logging out:", error);
      notify("Error logging out. Try again.");
    }
  };

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12 border-b border-[#eae2b7] pb-8 relative">
        <div>
          <h2 className="text-4xl md:text-6xl font-display font-extrabold text-[#003049]">Manager <span className="text-[#d62828]">Backstage</span></h2>
          <p className="text-[#64748b] font-medium mt-2">Update the diner experience in real-time. Direct access enabled.</p>
        </div>
        
        <div className="flex flex-wrap gap-4">
          <button 
            onClick={() => {
              setEditingItem(null);
              if (activeTab === 'menu') setMenuForm({ name: '', description: '', price: 0, category: 'Lunch', image: '', tags: [] });
              if (activeTab === 'gallery') setGalleryForm({ title: '', category: 'Food', size: 'medium', url: '' });
              if (activeTab === 'testimonials') setTestimonialForm({ name: '', role: '', text: '', rating: 5 });
              setIsAdding(true);
            }} 
            className="btn-family flex items-center justify-center gap-2 text-xs w-full sm:w-auto"
          >
            <i className="fas fa-plus"></i> New {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
          </button>
          
          <button 
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 px-6 py-4 bg-[#d62828] text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl shadow-lg hover:bg-[#003049] active:scale-95 transition-all w-full sm:w-auto"
          >
            <i className="fas fa-lock"></i> Lock Dashboard
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-12 border-b border-[#eae2b7] overflow-x-auto pb-2 scrollbar-hide">
        {(['menu', 'gallery', 'hours', 'content', 'testimonials'] as Tab[]).map(tab => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-4 font-black text-xs uppercase tracking-[0.2em] transition-all whitespace-nowrap ${activeTab === tab ? 'text-[#d62828] border-b-4 border-[#d62828]' : 'text-[#64748b] hover:text-[#003049]'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="relative">
        {saveStatus && (
          <div className="fixed top-24 right-10 z-[200] bg-[#003049] text-white px-8 py-4 rounded-[2rem] shadow-2xl flex items-center gap-4 animate-in slide-in-from-right-10">
            <div className="w-8 h-8 bg-[#fcbf49] text-[#003049] rounded-full flex items-center justify-center text-xs">
              <i className="fas fa-check"></i>
            </div>
            <span className="font-bold text-sm tracking-wide">{saveStatus}</span>
          </div>
        )}

        {activeTab === 'menu' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in duration-500">
            {items.map(item => (
              <div key={item.id} className="bg-white p-8 rounded-[3rem] border border-[#eae2b7] shadow-sm flex flex-col group hover:shadow-2xl hover:-translate-y-2 transition-all">
                <div className="h-48 bg-[#fdfaf5] rounded-[2rem] overflow-hidden mb-6 relative">
                  {item.image ? (
                    <img src={item.image} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[#eae2b7]"><i className="fas fa-image text-4xl"></i></div>
                  )}
                  <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur-md rounded-lg text-[10px] font-black text-[#d62828] uppercase shadow-sm">
                    {item.category}
                  </div>
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex justify-between items-start gap-4">
                    <h4 className="font-display font-black text-2xl text-[#003049]">{item.name}</h4>
                    
                    {/* --- ADDED: Hide price if it is 0 or missing --- */}
                    {item.price && item.price > 0 ? (
                      <span className="font-black text-[#d62828] text-lg">${Number(item.price).toFixed(2)}</span>
                    ) : null}
                    
                  </div>
                  <p className="text-xs text-[#64748b] font-medium leading-relaxed italic">"{item.description}"</p>
                </div>
                <div className="mt-8 flex gap-3">
                  <button 
                    onClick={() => { setEditingItem(item); setMenuForm(item); setIsAdding(true); }} 
                    className="flex-1 py-3 bg-[#fcbf49]/10 text-[#003049] rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-[#fcbf49] transition-all"
                  >
                    Edit Dish
                  </button>
                  <button 
                    onClick={() => { if(confirm('Delete dish?')) deleteItem(item.id); notify('Item Removed'); }} 
                    className="w-12 h-12 bg-red-50 text-[#d62828] rounded-2xl flex items-center justify-center hover:bg-[#d62828] hover:text-white transition-all"
                  >
                    <i className="fas fa-trash-alt"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'gallery' && (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 animate-in fade-in duration-500">
            {gallery.map(img => (
              <div key={img.id} className="relative group aspect-square rounded-[2rem] overflow-hidden border border-[#eae2b7] shadow-sm bg-white">
                <img src={img.url} className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-500" />
                <div className="absolute inset-0 bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-3">
                   <p className="text-[10px] font-black uppercase tracking-widest">{img.category}</p>
                   <div className="flex gap-2">
                     <button onClick={() => { setEditingItem(img); setGalleryForm(img); setIsAdding(true); }} className="w-10 h-10 bg-[#fcbf49] text-[#003049] rounded-full flex items-center justify-center"><i className="fas fa-edit"></i></button>
                     <button onClick={() => { if(confirm('Remove photo?')) deleteGalleryImage(img.id); notify('Photo Deleted'); }} className="w-10 h-10 bg-[#d62828] rounded-full flex items-center justify-center"><i className="fas fa-trash"></i></button>
                   </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'hours' && (
          <div className="max-w-3xl mx-auto bg-white p-12 rounded-[4rem] border border-[#eae2b7] shadow-xl animate-in fade-in duration-500">
            <div className="text-center mb-10">
              <i className="fas fa-clock text-4xl text-[#fcbf49] mb-4"></i>
              <h3 className="text-3xl font-display font-black text-[#003049]">Operating Hours</h3>
            </div>
            <div className="space-y-4">
              {Object.entries(hours).map(([day, val]) => {
                const data = val as DayHours;
                return (
                  <div key={day} className={`flex items-center justify-between p-6 rounded-3xl transition-all ${data.isClosed ? 'bg-red-50/50' : 'bg-[#fdfaf5]'}`}>
                    <span className="font-bold text-[#003049] w-24">{day}</span>
                    <div className="flex-1 flex items-center justify-center gap-4">
                      <input 
                        type="time" 
                        value={data.open} 
                        onChange={(e) => { updateHours(day, { ...data, open: e.target.value }); notify('Opening time updated'); }} 
                        className="bg-white border border-[#eae2b7] rounded-xl p-3 text-xs font-black text-[#003049]" 
                        disabled={data.isClosed} 
                      />
                      <span className="text-[#003049]/20"><i className="fas fa-arrow-right"></i></span>
                      <input 
                        type="time" 
                        value={data.close} 
                        onChange={(e) => { updateHours(day, { ...data, close: e.target.value }); notify('Closing time updated'); }} 
                        className="bg-white border border-[#eae2b7] rounded-xl p-3 text-xs font-black text-[#003049]" 
                        disabled={data.isClosed} 
                      />
                    </div>
                    <button 
                      onClick={() => { updateHours(day, { ...data, isClosed: !data.isClosed }); notify(data.isClosed ? 'Diner Opened' : 'Diner Closed'); }} 
                      className={`ml-6 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${data.isClosed ? 'bg-[#d62828] text-white shadow-lg' : 'bg-[#003049] text-white'}`}
                    >
                      {data.isClosed ? 'Closed' : 'Open'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'content' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 animate-in fade-in duration-500">
            <div className="space-y-8 bg-white p-12 rounded-[4rem] border border-[#eae2b7] shadow-xl">
              <h4 className="font-display font-black text-3xl text-[#003049] mb-4 border-b pb-4">Hero & Story</h4>
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-[#64748b] ml-4">Hero Headline</label>
                  <input type="text" value={content.heroTitle} onChange={(e) => updateContent({ heroTitle: e.target.value })} onBlur={() => notify('Title Updated')} className="w-full bg-[#fdfaf5] border-2 border-transparent focus:border-[#fcbf49] p-5 rounded-3xl font-bold text-[#003049] outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-[#64748b] ml-4">Hero Sub-Text</label>
                  <textarea rows={4} value={content.heroSubtitle} onChange={(e) => updateContent({ heroSubtitle: e.target.value })} onBlur={() => notify('Hero text updated')} className="w-full bg-[#fdfaf5] border-2 border-transparent focus:border-[#fcbf49] p-5 rounded-3xl font-bold resize-none text-[#003049] outline-none transition-all"></textarea>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-[#64748b] ml-4">The Diner Story (Home Page)</label>
                  <textarea rows={6} value={content.aboutStory} onChange={(e) => updateContent({ aboutStory: e.target.value })} onBlur={() => notify('Story Updated')} className="w-full bg-[#fdfaf5] border-2 border-transparent focus:border-[#fcbf49] p-5 rounded-3xl font-bold resize-none text-[#003049] outline-none transition-all"></textarea>
                </div>
              </div>
            </div>
            <div className="space-y-8 bg-white p-12 rounded-[4rem] border border-[#eae2b7] shadow-xl">
              <h4 className="font-display font-black text-3xl text-[#003049] mb-4 border-b pb-4">Social & Footers</h4>
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-[#64748b] ml-4">Announcement Banner</label>
                  <input type="text" value={content.announcement} onChange={(e) => updateContent({ announcement: e.target.value })} onBlur={() => notify('Banner Updated')} className="w-full bg-[#fdfaf5] border-2 border-transparent focus:border-[#fcbf49] p-5 rounded-3xl font-bold text-[#003049] outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-[#64748b] ml-4">Footer Bio</label>
                  <textarea rows={4} value={content.footerAbout} onChange={(e) => updateContent({ footerAbout: e.target.value })} onBlur={() => notify('Footer Saved')} className="w-full bg-[#fdfaf5] border-2 border-transparent focus:border-[#fcbf49] p-5 rounded-3xl font-bold resize-none text-[#003049] outline-none transition-all"></textarea>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'testimonials' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in duration-500">
            {testimonials.map(t => (
              <div key={t.id} className="bg-white p-10 rounded-[3rem] border border-[#eae2b7] shadow-lg flex flex-col gap-6 group hover:border-[#fcbf49] transition-all">
                <div className="flex justify-between items-start">
                  <div className="flex gap-1 text-[#fcbf49]">
                    {[...Array(t.rating)].map((_, i) => <i key={i} className="fas fa-star text-xs"></i>)}
                  </div>
                  <button onClick={() => { if(confirm('Remove feedback?')) deleteTestimonial(t.id); notify('Feedback Removed'); }} className="text-[#d62828] opacity-0 group-hover:opacity-100 transition-opacity"><i className="fas fa-trash"></i></button>
                </div>
                <p className="text-lg italic font-medium text-[#003049] leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-4 mt-auto">
                  <div className="w-12 h-12 bg-[#003049] text-white rounded-2xl flex items-center justify-center font-bold">{t.name.charAt(0)}</div>
                  <div>
                    <h5 className="font-bold text-[#003049]">{t.name}</h5>
                    <p className="text-[10px] font-black uppercase tracking-widest text-[#64748b]">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Editor Modals */}
      {isAdding && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-6 bg-[#003049]/80 backdrop-blur-md animate-in fade-in">
          <div className="relative bg-white w-full max-w-2xl rounded-[4rem] shadow-2xl overflow-hidden p-12 max-h-[90vh] overflow-y-auto">
            {isSaving && (
              <div className="absolute inset-0 z-[10] bg-white/95 flex flex-col items-center justify-center gap-6 animate-in fade-in">
                <div className="w-20 h-20 border-8 border-[#d62828] border-t-transparent rounded-full animate-spin"></div>
                <p className="font-display font-black text-[#003049] uppercase tracking-[0.4em] text-sm">Working in the Backstage...</p>
              </div>
            )}
            
            <div className="flex justify-between items-center mb-10">
              <h3 className="text-4xl font-display font-black text-[#003049] uppercase tracking-tighter">
                {editingItem ? 'Edit Existing' : 'New Creation'}
              </h3>
              <button onClick={() => setIsAdding(false)} className="w-12 h-12 rounded-full bg-[#fdfaf5] text-[#003049]/20 hover:text-[#d62828] transition-colors"><i className="fas fa-times"></i></button>
            </div>
            
            {activeTab === 'menu' && (
              <form onSubmit={(e) => { e.preventDefault(); performSave(() => { if(editingItem) updateItem({...editingItem, ...menuForm} as MenuItem); else addItem({...menuForm, id: Date.now().toString()} as MenuItem); notify(editingItem ? 'Dish Updated' : 'New Dish Added'); }); }} className="space-y-6">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input type="text" placeholder="Dish Name" required value={menuForm.name} onChange={e => setMenuForm({...menuForm, name: e.target.value})} className="w-full bg-[#fdfaf5] border-2 border-transparent focus:border-[#fcbf49] p-5 rounded-3xl font-bold text-lg text-[#003049] outline-none" />
                  
                  <div className="relative">
                    <span className="absolute left-5 top-1/2 -translate-y-1/2 text-[#64748b] font-bold">$</span>
                    {/* --- ADDED: Removed "required" tag here! --- */}
                    <input type="number" step="0.01" placeholder="0.00" value={menuForm.price || ''} onChange={e => setMenuForm({...menuForm, price: parseFloat(e.target.value) || 0})} className="w-full bg-[#fdfaf5] border-2 border-transparent focus:border-[#fcbf49] p-5 pl-10 rounded-3xl font-bold text-lg text-[#003049] outline-none" />
                  </div>
                </div>

                <textarea placeholder="Description" required rows={3} value={menuForm.description} onChange={e => setMenuForm({...menuForm, description: e.target.value})} className="w-full bg-[#fdfaf5] border-2 border-transparent focus:border-[#fcbf49] p-5 rounded-3xl font-bold resize-none text-[#003049] outline-none"></textarea>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <select value={menuForm.category} onChange={e => setMenuForm({...menuForm, category: e.target.value as any})} className="bg-[#fdfaf5] border-2 border-transparent focus:border-[#fcbf49] p-5 rounded-3xl font-bold text-[#003049] outline-none">
                    <option value="Breakfast">Breakfast</option>
                    <option value="Lunch">Lunch</option>
                    <option value="Dinner">Dinner</option>
                    <option value="Sandwiches">Sandwiches</option>
                    <option value="Burgers">Burgers</option>
                    <option value="Entrees">Entrees</option>
                    <option value="Sides">Sides</option>
                    <option value="Shakes">Shakes</option>
                    <option value="Drinks">Drinks</option>
                    <option value="Desserts">Desserts</option>
                  </select>
                  
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-black text-[#003049]/40 uppercase ml-4">Upload Dish Photo</label>
                    <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, 'menu')} className="text-xs font-bold text-[#003049]" />
                    {menuForm.image && <div className="mt-2 text-[10px] text-green-600 font-bold uppercase">Photo Ready!</div>}
                  </div>
                </div>
                <button type="submit" className="btn-family w-full py-6 text-xl shadow-2xl">Confirm Changes</button>
              </form>
            )}

            {activeTab === 'gallery' && (
              <form onSubmit={(e) => { e.preventDefault(); performSave(() => { if(editingItem) { notify('Snapshot Updated'); } else { addGalleryImage({...galleryForm, id: Date.now().toString()} as GalleryImage); notify('Snapshot Developed'); } }); }} className="space-y-6">
                <input type="text" placeholder="Photo Title" required value={galleryForm.title} onChange={e => setGalleryForm({...galleryForm, title: e.target.value})} className="w-full bg-[#fdfaf5] border-2 border-transparent focus:border-[#fcbf49] p-5 rounded-3xl font-bold text-lg text-[#003049] outline-none" />
                <div className="grid grid-cols-2 gap-4">
                  <select value={galleryForm.category} onChange={e => setGalleryForm({...galleryForm, category: e.target.value})} className="bg-[#fdfaf5] border-2 border-transparent focus:border-[#fcbf49] p-5 rounded-3xl font-bold text-[#003049] outline-none">
                    <option>Food</option><option>Ambiance</option><option>Vibe</option><option>Treats</option>
                  </select>
                  <select value={galleryForm.size} onChange={e => setGalleryForm({...galleryForm, size: e.target.value as any})} className="bg-[#fdfaf5] border-2 border-transparent focus:border-[#fcbf49] p-5 rounded-3xl font-bold text-[#003049] outline-none">
                    <option value="small">Small Square</option><option value="medium">Wide</option><option value="large">Big Hero</option>
                  </select>
                </div>
                <div className="space-y-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-black text-[#003049]/40 uppercase ml-4">Upload New Snapshot</label>
                    <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, 'gallery')} className="text-xs font-bold text-[#003049] bg-[#fdfaf5] p-4 rounded-2xl" />
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex-1 h-px bg-[#eae2b7]"></div>
                    <span className="text-[10px] font-black text-[#64748b] uppercase">or use URL</span>
                    <div className="flex-1 h-px bg-[#eae2b7]"></div>
                  </div>
                  <input type="text" placeholder="Image URL" value={galleryForm.url} onChange={e => setGalleryForm({...galleryForm, url: e.target.value})} className="w-full bg-[#fdfaf5] border-2 border-transparent focus:border-[#fcbf49] p-5 rounded-3xl font-bold text-[#003049] outline-none" />
                </div>
                <button type="submit" className="btn-family w-full py-6 text-xl shadow-2xl">Save to Gallery</button>
              </form>
            )}

            {activeTab === 'testimonials' && (
              <form onSubmit={(e) => { e.preventDefault(); performSave(() => { if(editingItem) updateTestimonial({...editingItem, ...testimonialForm} as Testimonial); else addTestimonial({...testimonialForm, id: Date.now().toString()} as Testimonial); notify('Feedback Shared'); }); }} className="space-y-6">
                <input type="text" placeholder="Neighbor Name" required value={testimonialForm.name} onChange={e => setTestimonialForm({...testimonialForm, name: e.target.value})} className="w-full bg-[#fdfaf5] border-2 border-transparent focus:border-[#fcbf49] p-5 rounded-3xl font-bold text-lg text-[#003049] outline-none" />
                <input type="text" placeholder="Role (e.g. Regular since '99)" required value={testimonialForm.role} onChange={e => setTestimonialForm({...testimonialForm, role: e.target.value})} className="w-full bg-[#fdfaf5] border-2 border-transparent focus:border-[#fcbf49] p-5 rounded-3xl font-bold text-[#003049] outline-none" />
                <textarea placeholder="Their Feedback" required rows={4} value={testimonialForm.text} onChange={e => setTestimonialForm({...testimonialForm, text: e.target.value})} className="w-full bg-[#fdfaf5] border-2 border-transparent focus:border-[#fcbf49] p-5 rounded-3xl font-bold resize-none text-[#003049] outline-none"></textarea>
                <div className="flex items-center gap-6 p-4">
                   <label className="text-xs font-black uppercase text-[#003049]/40">Rating:</label>
                   <div className="flex gap-4">
                      {[1,2,3,4,5].map(num => (
                        <button type="button" key={num} onClick={() => setTestimonialForm({...testimonialForm, rating: num})} className={`w-10 h-10 rounded-xl font-bold transition-all ${testimonialForm.rating === num ? 'bg-[#fcbf49] text-[#003049] shadow-lg' : 'bg-[#fdfaf5] text-[#003049]/20'}`}>{num}</button>
                      ))}
                   </div>
                </div>
                <button type="submit" className="btn-family w-full py-6 text-xl shadow-2xl">Publish Review</button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};