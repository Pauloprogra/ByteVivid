import { STEPS } from "../data";
import { ArrowRight, HelpCircle, PhoneCall, Send, Layout, Globe, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export default function HowItWorks() {
  const getStepIcon = (num: number) => {
    const iconClass = "h-6 w-6 text-brand-secondary";
    switch (num) {
      case 1: return <PhoneCall className={iconClass} />;
      case 2: return <Send className={iconClass} />;
      case 3: return <Layout className={iconClass} />;
      case 4: return <Globe className={iconClass} />;
      default: return <HelpCircle className={iconClass} />;
    }
  };

  return (
    <section id="comofunciona" className="py-24 bg-bg-primary relative overflow-hidden">
      {/* Background shape */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-brand-primary/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-xs font-semibold text-brand-secondary mb-4"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Processo Sem Complicações</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight text-white"
          >
            Seu Site Em Apenas 4 Passos
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-sans text-base sm:text-lg text-text-secondary mt-4 leading-relaxed"
          >
            Simplificamos todo o processo técnico. Você foca em governar ou gerenciar seu negócio e nossa agência faz o trabalho pesado de ponta a ponta.
          </motion.p>
        </div>

        {/* Modern Timeline Layout */}
        <div className="relative max-w-5xl mx-auto">
          {/* Central Connecting Guide Line (Desktop horizontal / Mobile vertical) */}
          <div className="hidden lg:block absolute top-[52px] left-12 right-12 h-0.5 bg-gradient-to-r from-brand-primary/30 via-brand-secondary/40 to-accent-green/20" />
          <div className="lg:hidden absolute left-8 top-10 bottom-10 w-0.5 bg-gradient-to-b from-brand-primary/30 to-brand-secondary/30" />

          {/* Stepper items */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-8">
            {STEPS.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.15 }}
                className="relative flex flex-row lg:flex-col items-start gap-6 lg:gap-0"
              >
                {/* Step Circle Indicator */}
                <div className="relative z-10 shrink-0 lg:mb-6">
                  <div className="h-[72px] w-[72px] rounded-2xl bg-slate-900 border-2 border-brand-primary hover:border-brand-secondary flex items-center justify-center text-white shadow-xl hover:scale-105 active:scale-95 transition-all duration-300">
                    {getStepIcon(step.number)}
                  </div>
                  {/* Step index pill layout */}
                  <span className="absolute -top-2.5 -right-2.5 h-6 w-6 rounded-full bg-brand-primary text-white font-mono text-xs font-bold flex items-center justify-center border-2 border-bg-primary shadow-md">
                    {step.number}
                  </span>
                </div>

                {/* Content description box */}
                <div className="flex-1 lg:pr-4">
                  <div className="inline-flex items-center px-2 py-0.5 bg-slate-800 border border-card-bg/60 rounded-md text-[10px] font-mono font-bold text-brand-secondary mb-2 uppercase tracking-wider">
                    {step.badge}
                  </div>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-white mb-2 leading-relaxed">
                    {step.title}
                  </h3>
                  <p className="font-sans text-sm text-text-secondary leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Dynamic Trust indicator banner below steps */}
        <div id="timeline-trust-stats" className="mt-20 max-w-4xl mx-auto p-6 bg-slate-900/40 border border-card-bg/80 rounded-2xl flex flex-col md:flex-row items-center justify-around gap-6 text-center md:text-left">
          <div className="flex items-center space-x-3.5">
            <span className="font-display font-extrabold text-3xl text-brand-secondary">Até 7 dias</span>
            <span className="text-sm text-text-secondary leading-tight">Prazo máximo de <br />entrega do site pronto</span>
          </div>
          <div className="hidden md:block w-px h-8 bg-card-bg" />
          <div className="flex items-center space-x-3.5">
            <span className="font-display font-extrabold text-3xl text-accent-green">100% OK</span>
            <span className="text-sm text-text-secondary leading-tight">Hospedagem, atualizações<br />e suporte inclusos</span>
          </div>
          <div className="hidden md:block w-px h-8 bg-card-bg" />
          <div className="flex items-center space-x-3.5">
            <span className="font-display font-extrabold text-3xl text-brand-primary">+150 sites</span>
            <span className="text-sm text-text-secondary leading-tight">Publicados e geridos <br />com satisfação garantida</span>
          </div>
        </div>

      </div>
    </section>
  );
}
