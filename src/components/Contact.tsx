import React from 'react';

const PHONE_NUMBER = "6514476985";
const EMAIL_ADDRESS = "xdiner2@gmail.com";
const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=501+Farwell+Ave+South+St.+Paul+MN+55075";

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-[#fdfaf5] animate-in fade-in slide-in-from-bottom-8 duration-1000">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-display font-black text-[#003049] uppercase tracking-tighter mb-4">
            Get In <span className="text-[#d62828]">Touch</span>
          </h2>
          <p className="text-[#64748b] font-medium text-lg max-w-2xl mx-auto">
            Have a question or want to place a large order? Reach out to the Stockmen's X Dinner family.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* CONTACT INFO CARDS */}
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-[#fcbf49]/10 flex items-start gap-6 hover:translate-x-2 transition-transform duration-300">
              <div className="w-14 h-14 bg-[#003049] rounded-2xl flex items-center justify-center text-[#fcbf49] shrink-0 shadow-lg">
                <i className="fas fa-map-marker-alt text-2xl"></i>
              </div>
              <div>
                <h4 className="text-xl font-display font-black text-[#003049] uppercase">Visit Us</h4>
                <p className="text-[#64748b] font-medium mt-1">501 Farwell Ave, South St. Paul, MN 55075</p>
                <a 
                  href={MAPS_URL} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-block mt-3 text-[#3b82f6] font-bold underline decoration-2 underline-offset-4 hover:text-[#d62828] hover:decoration-[#d62828] transition-colors"
                >
                  Find Your Restaurant
                </a>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-[#fcbf49]/10 flex items-start gap-6 hover:translate-x-2 transition-transform duration-300">
              <div className="w-14 h-14 bg-[#fcbf49] rounded-2xl flex items-center justify-center text-[#003049] shrink-0 shadow-lg">
                <i className="fas fa-phone-alt text-2xl"></i>
              </div>
              <div>
                <h4 className="text-xl font-display font-black text-[#003049] uppercase">Call Us</h4>
                <p className="text-[#64748b] font-medium mt-1">Give us a ring for quick orders.</p>
                <a href={`tel:${PHONE_NUMBER}`} className="text-2xl font-black text-[#d62828] block mt-1 hover:scale-105 origin-left transition-transform">
                  (651) 447-6985
                </a>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-[#fcbf49]/10 flex items-start gap-6 hover:translate-x-2 transition-transform duration-300">
              <div className="w-14 h-14 bg-[#d62828] rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg">
                <i className="fas fa-envelope text-2xl"></i>
              </div>
              <div>
                <h4 className="text-xl font-display font-black text-[#003049] uppercase">Email Us</h4>
                <p className="text-[#64748b] font-medium mt-1">Direct inquiries to our team.</p>
                <a href={`mailto:${EMAIL_ADDRESS}`} className="text-lg font-bold text-[#003049] hover:text-[#d62828] break-all transition-colors">
                  xdiner2@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* INTERACTIVE MAP */}
          <div className="h-full min-h-[450px] rounded-[3.5rem] overflow-hidden shadow-2xl border-8 border-white relative group">
            <iframe 
              title="Stockmens Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2826.963454728514!2d-93.0377016!3d44.8913!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87f7d603a1100001%3A0x1d58069ecdd!2s501%20Farwell%20Ave%2C%20South%20St%20Paul%2C%20MN%2055075!5e0!3m2!1sen!2sus!4v1700000000000"
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy"
              className="grayscale-[30%] group-hover:grayscale-0 transition-all duration-700"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
};