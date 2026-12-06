import React, { useState } from 'react';
import siteConfig from '../../data/siteConfig';
import { X, Send, Sparkles } from 'lucide-react';

const WhatsAppIcon = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.711 1.457h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const QUICK_PROMPTS = [
  "Hi! I need pricing and timeline for a 100ns / 200ns MD Simulation.",
  "Hello, I'd like a custom quote for Virtual Screening & Molecular Docking.",
  "Hi GrowMax! Can we discuss MM-GBSA and PCA dynamics for my protein target?",
];

export default function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');

  const phone = siteConfig.whatsapp?.phoneNumber || '916374355102';
  const displayPhone = siteConfig.whatsapp?.displayNumber || '+91 63743 55102';
  const defaultMsg = siteConfig.whatsapp?.defaultWelcomeMessage || 'Hello GrowMax! I would like to enquire about your MD Simulation services.';

  const handleSend = (text) => {
    const messageToSend = text || customMsg || defaultMsg;
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(messageToSend)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 select-none">
      {/* Quick Chat Popup Card */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 bg-[#031733]/95 dark:bg-[#070E1C]/95 backdrop-blur-xl border border-emerald-500/30 rounded-3xl shadow-2xl p-5 text-white animate-in fade-in slide-in-from-bottom-5 duration-200">
          {/* Card Header */}
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-[#25D366]/20 border border-[#25D366]/40 flex items-center justify-center text-[#25D366]">
                  <WhatsAppIcon className="w-5 h-5" />
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-[#031733] rounded-full animate-pulse" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-white flex items-center gap-1.5">
                  GrowMax Protocol Desk
                  <Sparkles size={12} className="text-emerald-400" />
                </h4>
                <p className="text-[11px] text-emerald-400 font-medium">
                  Computational Biophysicists &bull; Online
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition cursor-pointer"
              aria-label="Close WhatsApp chat popup"
            >
              <X size={16} />
            </button>
          </div>

          {/* Intro speech bubble */}
          <div className="my-3.5 bg-white/5 border border-white/10 rounded-2xl p-3 text-xs text-gray-200 leading-relaxed">
            <p>
              👋 Hello! Welcome to GrowMax Discovery. How can our computational biophysics team assist your research campaign today?
            </p>
            <p className="text-[10px] text-gray-400 mt-1.5">
              Direct Helpline: <span className="text-emerald-300 font-semibold">{displayPhone}</span>
            </p>
          </div>

          {/* Quick topic buttons */}
          <div className="space-y-1.5 mb-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
              Quick Protocol Questions:
            </p>
            {QUICK_PROMPTS.map((prompt, i) => (
              <button
                key={i}
                onClick={() => handleSend(prompt)}
                className="w-full text-left text-xs bg-white/5 hover:bg-[#25D366]/15 hover:border-[#25D366]/40 border border-white/10 rounded-xl px-3 py-2 text-gray-200 hover:text-white transition cursor-pointer flex items-center justify-between group"
              >
                <span className="line-clamp-1">{prompt}</span>
                <span className="text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity ml-1">&rarr;</span>
              </button>
            ))}
          </div>

          {/* Custom quick input & Start Chat */}
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Type your target or question..."
              value={customMsg}
              onChange={(e) => setCustomMsg(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleSend();
                }
              }}
              className="flex-1 bg-white/10 border border-white/15 rounded-full px-3.5 py-2 text-xs text-white placeholder-gray-400 focus:outline-none focus:border-[#25D366] transition"
            />
            <button
              onClick={() => handleSend()}
              className="bg-[#25D366] hover:bg-[#1EBE5D] text-white p-2.5 rounded-full shadow-lg shadow-[#25D366]/25 hover:shadow-[#25D366]/40 transition cursor-pointer shrink-0"
              title="Send to WhatsApp"
            >
              <Send size={14} />
            </button>
          </div>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-2xl shadow-[#25D366]/50 hover:shadow-[#25D366]/80 hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer"
        aria-label="Chat on WhatsApp with GrowMax team"
      >
        {/* Pulsing ring indicator */}
        <span className="absolute -inset-1 rounded-full bg-[#25D366]/40 animate-ping opacity-60 pointer-events-none" />

        {/* Online green indicator badge */}
        <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-emerald-300 border-2 border-white rounded-full" />

        {isOpen ? <X size={24} /> : <WhatsAppIcon className="w-7 h-7" />}
      </button>
    </div>
  );
}
