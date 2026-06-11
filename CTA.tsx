import { MessageSquare, ArrowRight, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export default function CTA() {
  return (
    <section id="cta-principal" className="py-24 bg-bg-primary relative overflow-hidden">
      {/* Background spotlights */}
      <div className="absolute top-[80px] left-1/4 w-[350px] h-[350px] bg-brand-primary/15 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute bottom-[-100px] right-1/4 w-[450px] h-[450px] bg-brand-secondary/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-tr from-slate-900 via-blue-950/30 to-slate-900 border border-brand-primary/30 rounded-[40px] p-8 sm:p-16 relative overflow-hidden shadow-2xl"
        >
          {/* Subtle grid pattern overlay inside card */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b10_1px,transparent_1px),linear-gradient(to_bottom,#1e293b10_1px,transparent_1px)] bg-[size:2rem_2rem] pointer-events-none" />

          {/* Sparkles icon */}
          <div className="mx-auto h-12 w-12 rounded-2xl bg-brand-primary/10 flex items-center justify-center text-brand-secondary mb-8 shadow-inner animate-float">
            <Sparkles className="h-6 w-6" />
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-tight max-w-3xl mx-auto mb-6">
            Pronto Para Colocar Seu Negócio Na Internet?
          </h2>

          <p className="font-sans text-base sm:text-lg text-text-secondary max-w-xl mx-auto mb-10 leading-relaxed">
            Comece hoje mesmo e tenha um site profissional sem gastar milhares de reais de uma vez. Seu site estará no ar atraindo novos clientes em tempo recorde.
          </p>

          {/* CTA Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center max-w-md mx-auto relative z-20">
            <a
              id="cta-bottom-start"
              href="#planos"
              className="flex items-center justify-center space-x-2 w-full sm:w-auto px-8 py-4 bg-brand-primary hover:bg-blue-700 text-white font-extrabold text-base rounded-xl shadow-xl shadow-brand-primary/20 transition-all duration-200"
            >
              <span>🚀 Quero Meu Site</span>
              <ArrowRight className="h-4.5 w-4.5" />
            </a>
            
            <a
              id="cta-bottom-whatsapp"
              href="https://wa.me/5513996342640?text=Ol%C3%A1!+Gostaria+de+come%C3%A7ar+meu+site+por+assinatura+na+ByteVivid."
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center space-x-2 w-full sm:w-auto px-8 py-4 bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white border border-card-bg/85 hover:border-text-secondary/20 transition-all duration-200"
            >
              <MessageSquare className="h-5 w-5 text-accent-green" />
              <span>📱 Chamar no WhatsApp</span>
            </a>
          </div>

          {/* Quick security trust stamp footer */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-text-secondary">
            <span>🛡️ Cancelamento livre a qualquer momento</span>
            <span className="hidden sm:inline-block">•</span>
            <span>⚡ Suporte ativado direto pelo WhatsApp</span>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
