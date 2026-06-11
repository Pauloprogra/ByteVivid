import { useState, useEffect } from "react";
import { MessageSquare, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show a helpful conversion popover after 4 seconds to catch interest!
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end space-y-2 select-none">
      
      {/* Dynamic Popover Tooltip for instant conversions */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            id="whatsapp-badge-popover"
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            className="bg-slate-900 border border-card-bg text-white px-4 py-3 rounded-2xl shadow-xl max-w-[240px] relative text-right flex flex-col items-end gap-1"
          >
            {/* Popover close button */}
            <button 
              id="close-whatsapp-popover"
              onClick={() => setShowTooltip(false)}
              className="absolute top-1 right-2 text-slate-500 hover:text-white text-xs hover:font-bold focus:outline-none"
            >
              ×
            </button>
            <div className="flex items-center space-x-1 justify-end text-[10px] font-mono font-extrabold text-accent-green uppercase tracking-wider">
              <Sparkles className="h-3 w-3" />
              <span>Suporte Ativo</span>
            </div>
            <p className="font-sans text-[11px] font-semibold text-slate-200 text-center leading-relaxed mt-1">
              Olá! Fale conosco agora e tire suas dúvidas por áudio ou texto! ⚡
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Pulse Floating Circle Trigger */}
      <motion.a
        id="floating-whatsapp-btn"
        href="https://wa.me/5513996342640?text=Ol%C3%A1%21+Estou+navegando+pelo+site+da+ByteVivid+e+gostaria+de+saber+mais+sobre+a+cria%C3%A7%C3%A3o+de+sites+por+assinatura."
        target="_blank"
        rel="noreferrer"
        className="relative group h-14 w-14 rounded-full bg-accent-green text-white shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95"
        whileTap={{ scale: 0.9 }}
        aria-label="Falar no WhatsApp"
      >
        {/* Infinite pulse decoration */}
        <span className="absolute -inset-1 rounded-full bg-accent-green/45 animate-ping opacity-60" />

        <MessageSquare className="h-6 w-6 stroke-[2.2] relative z-10" />

        {/* Hover label for desktop */}
        <span className="absolute right-16 scale-0 group-hover:scale-100 transition-all duration-200 bg-slate-900 border border-card-bg text-white text-xs font-bold px-4 py-2 rounded-xl whitespace-nowrap shadow-xl">
          Falar no WhatsApp ⚡
        </span>
      </motion.a>

    </div>
  );
}
