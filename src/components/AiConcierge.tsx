
import React, { useState, useRef, useEffect } from 'react';
import { getConciergeResponse } from '../geminiService';
import { ChatMessage } from '../types';

export const AiConcierge: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Howdy, partner! I'm Buddy, your diner helper. Looking for something tasty for the whole family today?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    const response = await getConciergeResponse(userMsg, messages);
    
    setIsTyping(false);
    setMessages(prev => [...prev, { role: 'model', text: response }]);
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 md:bottom-10 md:right-10 w-14 h-14 md:w-20 md:h-20 rounded-full flex items-center justify-center z-[150] transition-all duration-500 shadow-2xl ${
          isOpen ? 'bg-[#d62828] text-white rotate-[135deg]' : 'bg-[#fcbf49] text-[#003049] hover:scale-110 active:scale-95'
        }`}
      >
        <i className={`fas ${isOpen ? 'fa-plus' : 'fa-smile'} text-2xl md:text-4xl`}></i>
        {!isOpen && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d62828] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-[#d62828]"></span>
          </span>
        )}
      </button>

      {/* Backdrop */}
      <div 
        className={`fixed inset-0 z-[140] bg-[#003049]/40 backdrop-blur-sm transition-opacity duration-500 lg:hidden ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsOpen(false)}
      ></div>

      <div className={`fixed bottom-24 right-6 md:bottom-32 md:right-10 w-[calc(100vw-3rem)] md:w-[420px] max-h-[70vh] md:h-[600px] bg-white rounded-[2.5rem] z-[150] flex flex-col shadow-2xl border-4 border-[#eae2b7] overflow-hidden transition-all duration-500 ${
        isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-75 opacity-0 translate-y-12 pointer-events-none'
      }`}>
        <div className="p-6 bg-[#003049] flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#fcbf49] flex items-center justify-center text-[#003049] shadow-inner rotate-3">
               <i className={`fas fa-hamburger text-xl ${isTyping ? 'animate-bounce' : ''}`}></i>
            </div>
            <div>
              <h3 className="text-white font-display font-extrabold text-xl leading-tight">Buddy Bot</h3>
              <p className="text-[#fcbf49] text-[10px] uppercase font-black tracking-widest italic opacity-80">Stockmen's AI Concierge</p>
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-white/20 hover:text-white transition-colors">
            <i className="fas fa-times"></i>
          </button>
        </div>

        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#fdfaf5]"
        >
          {messages.map((msg, idx) => (
            <div 
              key={idx} 
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}
            >
              <div className={`max-w-[85%] p-4 rounded-[2rem] text-sm font-medium leading-relaxed shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-[#d62828] text-white rounded-br-none' 
                  : 'bg-white border-2 border-[#eae2b7] text-[#003049] rounded-bl-none'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex flex-col gap-2 ml-2">
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-black text-[#003049]/30">
                <span className="w-1.5 h-1.5 bg-[#d62828] rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-[#fcbf49] rounded-full animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-1.5 h-1.5 bg-[#003049] rounded-full animate-bounce [animation-delay:0.4s]"></span>
                Buddy is in the kitchen...
              </div>
              <div className="w-32 h-1.5 bg-[#eae2b7] rounded-full overflow-hidden">
                <div className="h-full bg-[#d62828] w-full -translate-x-full animate-[shimmer_2s_infinite] origin-left"></div>
              </div>
            </div>
          )}
        </div>

        <div className="p-6 bg-white border-t-2 border-[#eae2b7]">
          <div className="relative group flex items-center gap-3">
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask Buddy for a suggestion..."
              className="flex-1 bg-[#fdfaf5] border-2 border-transparent focus:border-[#fcbf49] rounded-2xl py-4 px-6 text-sm font-bold focus:outline-none placeholder:text-[#003049]/20 transition-all shadow-inner"
            />
            <button 
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className={`w-14 h-14 bg-[#003049] text-white rounded-2xl flex items-center justify-center shadow-lg transition-all ${
                !input.trim() || isTyping ? 'opacity-20 cursor-not-allowed scale-90' : 'hover:bg-[#d62828] active:scale-95'
              }`}
            >
              <i className={`fas ${isTyping ? 'fa-spinner fa-spin' : 'fa-paper-plane'} text-xs`}></i>
            </button>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </>
  );
};
