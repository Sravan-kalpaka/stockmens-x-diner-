import React, { useState, useEffect, Suspense, lazy } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from './firebase'; 
import AdminLogin from './components/AdminLogin'; 

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MovingRibbon } from './components/MovingRibbon'; 
import { MenuProvider, useMenu } from './contexts/MenuContext';
import { Footer } from './components/Footer';

// LAZY LOADING: Components are only loaded when needed
const Menu = lazy(() => import('./components/Menu').then(module => ({ default: module.Menu })));
const Gallery = lazy(() => import('./components/Gallery').then(module => ({ default: module.Gallery })));
const Testimonials = lazy(() => import('./components/Testimonials').then(module => ({ default: module.Testimonials })));
const Contact = lazy(() => import('./components/Contact').then(module => ({ default: module.Contact })));
const AdminDashboard = lazy(() => import('./components/AdminDashboard').then(module => ({ default: module.AdminDashboard })));

const PHONE_NUMBER = "6514476985"; 

// Simple Loading Spinner for Lazy Sections
const SectionLoader = () => (
  <div className="py-20 flex justify-center items-center">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#d62828]"></div>
  </div>
);

const AppContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const { content } = useMenu();
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (activeTab === 'contact' || activeTab === 'admin') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeTab]);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNavigation = (section: string) => {
    const homeSections = ['home', 'menu', 'gallery', 'testimonials'];
    if (homeSections.includes(section)) {
      if (activeTab !== 'home') {
        setActiveTab('home');
        setTimeout(() => scrollToSection(section), 150);
      } else {
        scrollToSection(section);
      }
    } else {
      setActiveTab(section);
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#fdfaf5] text-[#003049] selection:bg-[#fcbf49] selection:text-[#003049] flex flex-col pb-12 md:pb-0">
      <Navbar onNavigate={handleNavigation} />

      <div className="mt-24">
        <style>
          {`
            @keyframes menu-ticker {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .animate-menu-ticker {
              animation: menu-ticker 120s linear infinite;
              will-change: transform;
              transform: translateZ(0); 
            }
            .group:hover .animate-menu-ticker {
              animation-play-state: paused;
            }
          `}
        </style>
        <MovingRibbon />
      </div>
      
      <main className="flex-1 -mt-8 md:-mt-12 relative z-30">
        <Suspense fallback={<SectionLoader />}>
          {activeTab === 'home' && (
            <div className="animate-in fade-in duration-700">
              <Hero onExplore={() => handleNavigation('menu')} />
              
              <section className="py-24 md:py-32 px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                  <div className="order-2 lg:order-1 relative flex justify-center lg:justify-start">
                     <div className="relative max-w-sm w-full">
                       <div className="aspect-[4/5] md:aspect-square rounded-[4rem] overflow-hidden border-[16px] border-white shadow-2xl">
                          <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1200" alt="Diner" className="w-full h-full object-cover" />
                       </div>
                     </div>
                  </div>
                  <div className="order-1 lg:order-2 space-y-10 text-center lg:text-left">
                    <h2 className="text-5xl md:text-7xl lg:text-8xl font-display font-extrabold text-[#003049] leading-[1.05] tracking-tight">{content?.aboutHeadline || "Welcome"}</h2>
                    <p className="text-[#64748b] font-medium text-lg md:text-xl leading-relaxed max-w-2xl mx-auto lg:mx-0">{content?.aboutStory}</p>
                  </div>
                </div>
              </section>

              <Gallery />
              <div id="menu">
                <Menu />
              </div>
              <Testimonials />
            </div>
          )}
          
          {activeTab === 'contact' && <Contact />}
          
          {activeTab === 'admin' && (
            authLoading ? (
              <div className="flex items-center justify-center min-h-[50vh] text-[#003049] font-bold">Checking Credentials...</div>
            ) : user ? (
              <AdminDashboard />
            ) : (
              <AdminLogin />
            )
          )}
        </Suspense>
      </main>
      
      <Footer onNavigate={handleNavigation} />

      <div className="fixed bottom-8 right-6 md:hidden z-[100]">
        <a 
          href={`tel:${PHONE_NUMBER}`}
          className="w-16 h-16 bg-[#d62828] text-white rounded-full flex items-center justify-center shadow-[0_8px_30px_rgba(214,40,40,0.5)] border-4 border-white active:scale-90 transition-all duration-300"
        >
          <i className="fas fa-phone-alt text-2xl"></i>
        </a>
      </div>
    </div>
  );
};

const App: React.FC = () => (
  <MenuProvider>
    <AppContent />
  </MenuProvider>
);

export default App;