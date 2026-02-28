import React, { createContext, useContext, useState, useEffect } from 'react';
import { collection, doc, setDoc, deleteDoc, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase'; // Pulling in your new cloud database!
import { MenuItem, BusinessHours, SiteContent, Testimonial, GalleryImage } from '../types';
import { MENU_ITEMS as INITIAL_MENU } from '../constants';

interface MenuContextType {
  items: MenuItem[];
  hours: BusinessHours;
  content: SiteContent;
  testimonials: Testimonial[];
  gallery: GalleryImage[];
  isLoading: boolean;
  addItem: (item: MenuItem) => void;
  updateItem: (item: MenuItem) => void;
  deleteItem: (id: string) => void;
  updateHours: (day: string, hours: { open: string; close: string; isClosed: boolean }) => void;
  updateContent: (newContent: Partial<SiteContent>) => void;
  addTestimonial: (t: Testimonial) => void;
  updateTestimonial: (t: Testimonial) => void;
  deleteTestimonial: (id: string) => void;
  addGalleryImage: (img: GalleryImage) => void;
  deleteGalleryImage: (id: string) => void;
}

// --- CONSTANTS & DEFAULTS ---
const DEFAULT_HOURS: BusinessHours = {
  Monday: { open: '07:00', close: '19:00', isClosed: false },
  Tuesday: { open: '07:00', close: '19:00', isClosed: false },
  Wednesday: { open: '07:00', close: '19:00', isClosed: false },
  Thursday: { open: '07:00', close: '19:00', isClosed: false },
  Friday: { open: '07:00', close: '19:00', isClosed: false },
  Saturday: { open: '07:00', close: '19:00', isClosed: false },
  Sunday: { open: '07:00', close: '19:00', isClosed: false },
};

const DEFAULT_CONTENT: SiteContent = {
  heroTitle: "Where Family Feasts Begin.",
  heroSubtitle: "Classic comfort food made with love. Neighborly since 1969. Serving the South St. Paul community and MMA family.",
  aboutHeadline: "Classic Food, Community Roots.",
  aboutStory: "Stockmen's X Diner has been the heart of the neighborhood since 1969. We're proud to serve our local community and visitors with fresh, hearty meals and a warm smile.",
  footerAbout: "Serving South St. Paul since 1969. Quality ingredients, friendly smiles, and a little bit of magic in every meal.",
  announcement: "Best Burgers and Gyros in Town!",
  testimonialsHeadline: "What the Neighbors Say",
  testimonialsSubheadline: "Straight from the counter to your ears. We love our regulars!",
  email: "xdiner2@gmail.com",
  phone: "6514476985"
};

const DEFAULT_TESTIMONIALS: Testimonial[] = [
  { id: 't1', name: "Jim S.", text: "Been coming here since the 70s. The Gyro Sandwich is the real deal, and the service makes you feel like family.", rating: 5, date: "2024-01-10" },
  { id: 't2', name: "Sarah M.", text: "Best breakfast spot in South St. Paul! Those hashbrowns are legendary. Perfect for a post-training meal.", rating: 5, date: "2024-02-05" }
];

const DEFAULT_GALLERY: GalleryImage[] = [
  { id: 'g1', url: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=800", caption: "Our Classic Dining Counter", category: "Ambiance", size: "medium" },
  { id: 'g2', url: "https://images.unsplash.com/photo-1594179047519-f347310d3322?auto=format&fit=crop&q=80&w=800", caption: "The Famous Gyro Platter", category: "Food", size: "medium" }
];

// 🍔 ADDED YOUR GYRO TO THE INITIAL SEED LIST
const GYRO_ITEM: MenuItem = {
  id: 'gyro-sandwich',
  name: "Gyro Sandwich",
  description: "Authentic gyro meat on warm pita with lettuce, tomatoes, and onions. Served with your choice of hashbrowns, fries, or rice.",
  price: 13.99,
  category: "Lunch",
  image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&q=80&w=800",
  tags: []
};

// --- CONTEXT CREATION ---
const MenuContext = createContext<MenuContextType | undefined>(undefined);

export const MenuProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [hours, setHours] = useState<BusinessHours>(DEFAULT_HOURS);
  const [content, setContent] = useState<SiteContent>(DEFAULT_CONTENT);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [gallery, setGallery] = useState<GalleryImage[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // REAL-TIME FIREBASE SYNC
  useEffect(() => {
    // 1. Listen to Menu Items
    const unsubMenu = onSnapshot(collection(db, 'menu'), (snapshot) => {
      if (snapshot.empty) {
        // If database is empty, push default menu + your new Gyro to the cloud!
        const initialSeed = [...INITIAL_MENU];
        if (!initialSeed.some(i => i.id === 'gyro-sandwich')) initialSeed.push(GYRO_ITEM);
        initialSeed.forEach(item => setDoc(doc(db, 'menu', item.id.toString()), item));
      } else {
        setItems(snapshot.docs.map(doc => doc.data() as MenuItem));
      }
    });

    // 2. Listen to Gallery
    const unsubGallery = onSnapshot(collection(db, 'gallery'), (snapshot) => {
      if (snapshot.empty) {
        DEFAULT_GALLERY.forEach(img => setDoc(doc(db, 'gallery', img.id), img));
      } else {
        setGallery(snapshot.docs.map(doc => doc.data() as GalleryImage));
      }
    });

    // 3. Listen to Testimonials
    const unsubTestimonials = onSnapshot(collection(db, 'testimonials'), (snapshot) => {
      if (snapshot.empty) {
        DEFAULT_TESTIMONIALS.forEach(t => setDoc(doc(db, 'testimonials', t.id), t));
      } else {
        setTestimonials(snapshot.docs.map(doc => doc.data() as Testimonial));
      }
    });

    // 4. Listen to Hours (Saved as a single document)
    const unsubHours = onSnapshot(doc(db, 'settings', 'hours'), (docSnap) => {
      if (!docSnap.exists()) {
        setDoc(doc(db, 'settings', 'hours'), DEFAULT_HOURS);
      } else {
        setHours(docSnap.data() as BusinessHours);
      }
    });

    // 5. Listen to Content (Saved as a single document)
    const unsubContent = onSnapshot(doc(db, 'settings', 'content'), (docSnap) => {
      if (!docSnap.exists()) {
        setDoc(doc(db, 'settings', 'content'), DEFAULT_CONTENT);
      } else {
        setContent(docSnap.data() as SiteContent);
      }
    });

    // Turn off loading screen once listeners are attached
    setTimeout(() => setIsLoading(false), 800);

    // Cleanup listeners if component unmounts
    return () => {
      unsubMenu(); unsubGallery(); unsubTestimonials(); unsubHours(); unsubContent();
    };
  }, []);

  // --- ACTIONS (Now saving directly to Cloud!) ---
  const addItem = async (item: MenuItem) => await setDoc(doc(db, 'menu', item.id.toString()), item);
  const updateItem = async (item: MenuItem) => await setDoc(doc(db, 'menu', item.id.toString()), item);
  const deleteItem = async (id: string) => await deleteDoc(doc(db, 'menu', id.toString()));

  const updateHours = async (day: string, newDayHours: any) => {
    const updated = { ...hours, [day]: newDayHours };
    await setDoc(doc(db, 'settings', 'hours'), updated);
  };

  const updateContent = async (newContent: Partial<SiteContent>) => {
    const updated = { ...content, ...newContent };
    await setDoc(doc(db, 'settings', 'content'), updated);
  };

  const addTestimonial = async (t: Testimonial) => await setDoc(doc(db, 'testimonials', t.id), t);
  const updateTestimonial = async (t: Testimonial) => await setDoc(doc(db, 'testimonials', t.id), t);
  const deleteTestimonial = async (id: string) => await deleteDoc(doc(db, 'testimonials', id));

  const addGalleryImage = async (img: GalleryImage) => await setDoc(doc(db, 'gallery', img.id), img);
  const deleteGalleryImage = async (id: string) => await deleteDoc(doc(db, 'gallery', id));

  return (
    <MenuContext.Provider value={{ 
      items, hours, content, testimonials, gallery, isLoading,
      addItem, updateItem, deleteItem, 
      updateHours, updateContent,
      addTestimonial, updateTestimonial, deleteTestimonial,
      addGalleryImage, deleteGalleryImage
    }}>
      {children}
    </MenuContext.Provider>
  );
};

export const useMenu = () => {
  const context = useContext(MenuContext);
  if (!context) throw new Error('useMenu must be used within a MenuProvider');
  return context;
};