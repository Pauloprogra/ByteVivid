import { useState } from "react";
import { FAQS } from "../data";
import { ChevronDown, HelpCircle, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>("faq-1");

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 bg-bg-secondary relative overflow-hidden">
      {/* Background shapes */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-brand-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-xs font-semibold text-brand-secondary mb-4"
          >
            <HelpCircle className="h-3.5 w-3.5" />
            <span>Dúvidas Comuns Respondidas</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight text-white animate-fade-in"
          >
            Perguntas Frequentes
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-sans text-base sm:text-lg text-text-secondary mt-4 leading-relaxed"
          >
            Tem alguma dúvida sobre como funciona o site por assinatura da ByteVivid? Veja as respostas rápidas abaixo.
          </motion.p>
        </div>

        {/* Accordion List container */}
        <div className="space-y-4 max-w-3xl mx-auto">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-card-bg/60 border border-card-bg/80 rounded-2xl overflow-hidden transition-all duration-300"
              >
                {/* Accordion trigger button */}
                <button
                  id={`faq-btn-${faq.id}`}
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full text-left p-6 flex justify-between items-center gap-4 hover:bg-slate-800/40 transition-colors focus:outline-none"
                >
                  <span className="font-display font-bold text-base sm:text-lg text-white pr-4">
                    {faq.question}
                  </span>
                  
                  <div className={`h-8 w-8 rounded-full bg-slate-900 border border-card-bg flex items-center justify-center text-text-secondary shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 text-white" : ""}`}>
                    <ChevronDown className="h-4 w-4" />
                  </div>
                </button>

                {/* Animated content body with framer-motion */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-body-${faq.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-text-secondary font-sans leading-relaxed border-t border-card-bg/30">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic bottom assist box */}
        <div className="mt-12 text-center bg-slate-900/60 border border-card-bg/80 p-6 rounded-2xl max-w-xl mx-auto relative overflow-hidden">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-left">
              <h4 className="text-sm font-bold text-white font-display">Ainda tem alguma dúvida?</h4>
              <p className="text-xs text-text-secondary mt-1">Converse direto no WhatsApp com um consultor humano da nossa agência.</p>
            </div>
            
            <a
              id="faq-sub-chat"
              href="https://wa.me/5513996342640?text=Ol%C3%A1!+Tenho+d%C3%BAvidas+sobre+o+site+por+assinatura+da+ByteVivid."
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 bg-brand-secondary/15 hover:bg-brand-secondary/25 border border-brand-secondary/30 text-brand-secondary font-bold text-xs rounded-xl flex items-center gap-1.5 transition-all shrink-0"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chamar Suporte</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
