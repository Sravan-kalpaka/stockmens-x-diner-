import React, { useState } from 'react';
// --- ADDED: The persistence imports for auto-locking ---
import { signInWithEmailAndPassword, setPersistence, browserSessionPersistence } from 'firebase/auth';
import { auth } from '../firebase'; // Notice the '../' because we are inside the components folder looking out!

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // --- ADDED: The Master Email Check ---
    const myMasterEmail = "xdiner2@gmail.com"; 

    if (email.toLowerCase() !== myMasterEmail.toLowerCase()) {
      setError('Unauthorized user. Only the master admin can access this portal.');
      return; // This stops the login process instantly
    }
    // -------------------------------------

    try {
      // --- ADDED: "Bank Level" Auto-Lock Feature ---
      // This tells Firebase to destroy the login key the moment the browser tab closes
      await setPersistence(auth, browserSessionPersistence);
      
      // Then we log in normally
      await signInWithEmailAndPassword(auth, email, password);
      // We don't need any redirect code! App.tsx will see you are logged in and instantly swap this for the Dashboard.
    } catch (err) {
      setError('Invalid email or password. Access denied.');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center py-32 bg-[#fdfaf5] px-6 min-h-[70vh]">
      <div className="p-10 bg-white rounded-[3rem] shadow-2xl w-full max-w-md border border-[#eae2b7] relative overflow-hidden">
        
        {/* Decorative Top Accent */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-[#d62828]"></div>

        <div className="text-center mb-10 mt-4">
          <div className="w-16 h-16 bg-[#fcbf49] text-[#003049] rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl shadow-lg transform -rotate-3">
            <i className="fas fa-lock"></i>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-black text-[#003049] uppercase tracking-tighter">Manager Access</h2>
          <p className="text-[#64748b] font-medium mt-2 text-sm">Sign in to edit live website content.</p>
        </div>
        
        {error && (
          <div className="mb-8 p-4 bg-red-50 border-l-4 border-[#d62828] rounded-r-2xl flex items-center gap-3 text-[#d62828] animate-in fade-in slide-in-from-top-2">
            <i className="fas fa-exclamation-circle"></i>
            <p className="text-sm font-bold">{error}</p>
          </div>
        )}
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-[#64748b] ml-4">Email Address</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#fdfaf5] border-2 border-transparent focus:border-[#fcbf49] p-5 rounded-3xl font-bold text-[#003049] outline-none transition-all"
              placeholder="xdiner2@gmail.com"
              required 
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-[#64748b] ml-4">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#fdfaf5] border-2 border-transparent focus:border-[#fcbf49] p-5 rounded-3xl font-bold text-[#003049] outline-none transition-all"
              placeholder="••••••••"
              required 
            />
          </div>
          
          <button 
            type="submit" 
            className="w-full py-6 mt-4 font-black tracking-[0.2em] text-xs uppercase text-white bg-[#003049] rounded-3xl hover:bg-[#d62828] shadow-xl hover:shadow-2xl hover:-translate-y-1 active:translate-y-0 transition-all focus:outline-none flex justify-center items-center gap-3"
          >
            <i className="fas fa-key"></i> Unlock Dashboard
          </button>
        </form>
      </div>
    </div>
  );
}