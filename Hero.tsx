import { useState } from "react";
import { CheckCircle2, Monitor, Tablet, Smartphone, ChevronRight, MessageSquare, Play, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Hero() {
  const [activeTemplate, setActiveTemplate] = useState<"clinic" | "law" | "food">("clinic");

  const templates = {
    clinic: {
      name: "PetCare Shop",
      tagline: "O melhor cuidado para o seu pet",
      primaryColor: "bg-emerald-500",
      accentColor: "emerald",
      bgGradient: "from-emerald-950 to-slate-900",
      heroText: "O Melhor Cuidado para seu Pet",
      buttonText: "Agendar Serviço",
      badge: "⭐ 4.9 no Google",
      feature1: "Banho & Tosa",
      feature2: "Atendimento com Amor"
    },
    law: {
      name: "Silva & Associados",
      tagline: "Defesa jurídica com excelência",
      primaryColor: "bg-amber-600",
      accentColor: "amber",
      bgGradient: "from-amber-950 to-slate-900",
      heroText: "Soluções Jurídicas Eficazes & Seguras",
      buttonText: "Falar com Advogado",
      badge: "⚖️ Direto & Ágil",
      feature1: "Suporte corporativo",
      feature2: "Alta taxa de êxito"
    },
    food: {
      name: "Monster Burger",
      tagline: "O melhor hambúrguer artesanal",
      primaryColor: "bg-red-500",
      accentColor: "red",
      bgGradient: "from-red-950 to-slate-900",
      heroText: "Matador de Fome Extremo",
      buttonText: "Ver Cardápio",
      badge: "🍔 Delivery Grátis",
      feature1: "Ingredientes frescos",
      feature2: "Entrega em 30 min"
    }
  };

  const current = templates[activeTemplate];

  const valueProps = [
    "Sem taxa de entrada",
    "Entrega em até 7 dias",
    "Suporte pelo WhatsApp",
    "Alterações ilimitadas"
  ];

  return (
    <section id="inicio" className="relative pt-32 pb-24 md:pt-40 md:pb-32 bg-bg-primary overflow-hidden">
      {/* Background radial effects */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-primary/10 rounded-full blur-[120px] animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[600px] h-[600px] bg-brand-secondary/10 rounded-full blur-[150px] animate-pulse-slow pointer-events-none" />
      
      {/* Subtle grid backdrop overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b1a_1px,transparent_1px),linear-gradient(to_bottom,#1e293b1a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Text content (Left side) */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
            
            {/* Offer Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-xs font-semibold text-brand-secondary mb-6"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Criação de Sites por Assinatura</span>
            </motion.div>

            {/* Title */}
            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              id="hero-title"
              className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight text-white leading-[1.11] mb-6"
            >
              Seu Site Profissional <br />
              <span className="bg-gradient-to-r from-blue-500 via-cyan-400 to-green-400 bg-clip-text text-transparent">
                Por Apenas R$100/Mês
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              id="hero-subtitle"
              className="font-sans text-lg text-text-secondary max-w-xl md:text-xl leading-relaxed mb-8"
            >
              Tenha uma presença digital moderna para sua empresa sem precisar investir milhares de reais de uma vez. Sites rápidos, responsivos, com suporte e atualizações inclusas.
            </motion.p>

            {/* Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-10"
            >
              <a
                id="hero-cta-main"
                href="#planos"
                className="flex items-center justify-center space-x-2 px-8 py-4 rounded-xl text-base font-bold text-white bg-brand-primary shadow-lg shadow-brand-primary/20 hover:bg-blue-700 hover:shadow-brand-primary/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                <span>🚀 Quero Meu Site</span>
                <ChevronRight className="h-4 w-4" />
              </a>
              <a
                id="hero-cta-whatsapp"
                href="https://wa.me/5513996342640?text=Ol%C3%A1!+Gostaria+de+saber+mais+sobre+o+site+por+assinatura+da+ByteVivid."
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center space-x-2 px-8 py-4 rounded-xl text-base font-bold text-text-secondary bg-card-bg border border-card-bg hover:text-white hover:border-text-secondary/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                <MessageSquare className="h-5 w-5 text-accent-green" />
                <span>📱 Falar no WhatsApp</span>
              </a>
            </motion.div>

            {/* Quick Value Props */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="grid grid-cols-2 gap-y-3 gap-x-6 text-left max-w-md"
            >
              {valueProps.map((prop, idx) => (
                <div key={idx} className="flex items-center space-x-2 text-sm text-text-secondary">
                  <CheckCircle2 className="h-4.5 w-4.5 text-accent-green shrink-0" />
                  <span className="font-sans font-medium">{prop}</span>
                </div>
              ))}
            </motion.div>

          </div>

          {/* Interactive CSS App Mockup (Right side) */}
          <div className="lg:col-span-6 flex flex-col items-center">
            
            {/* Interactive Template Selector Tabs */}
            <div className="flex bg-slate-900 border border-card-bg p-1.5 rounded-xl mb-6 relative z-20">
              <button
                id="tab-clinic"
                onClick={() => setActiveTemplate("clinic")}
                className={`px-4 py-2 rounded-lg text-xs md:text-sm font-semibold transition-all ${
                  activeTemplate === "clinic"
                    ? "bg-brand-primary text-white shadow-md shadow-brand-primary/20"
                    : "text-text-secondary hover:text-white"
                }`}
              >
                🐶 Pet Shop
              </button>
              <button
                id="tab-law"
                onClick={() => setActiveTemplate("law")}
                className={`px-4 py-2 rounded-lg text-xs md:text-sm font-semibold transition-all ${
                  activeTemplate === "law"
                    ? "bg-brand-primary text-white shadow-md shadow-brand-primary/20"
                    : "text-text-secondary hover:text-white"
                }`}
              >
                ⚖️ Advocacia
              </button>
              <button
                id="tab-food"
                onClick={() => setActiveTemplate("food")}
                className={`px-4 py-2 rounded-lg text-xs md:text-sm font-semibold transition-all ${
                  activeTemplate === "food"
                    ? "bg-brand-primary text-white shadow-md shadow-brand-primary/20"
                    : "text-text-secondary hover:text-white"
                }`}
              >
                🍔 Burger
              </button>
            </div>

            {/* Mockups Container */}
            <div className="relative w-full max-w-[500px] h-[340px] sm:h-[420px] select-none scale-90 sm:scale-100">
              
              {/* Backglow corresponding to active template */}
              <div className={`absolute -inset-2 bg-gradient-to-tr from-brand-primary/20 to-brand-secondary/20 rounded-full blur-3xl opacity-50 transition-all duration-500`} />

              {/* 1. Notebook Mockup (Backbone) */}
              <div className="absolute top-0 left-4 sm:left-6 w-[88%] sm:w-[90%] aspect-[16/10] bg-zinc-800 rounded-xl p-[2px] shadow-2xl border border-zinc-700/80">
                
                {/* Notebook Screen border */}
                <div className="w-full h-full bg-slate-950 rounded-lg overflow-hidden border border-zinc-950 relative flex flex-col">
                  
                  {/* Simulated site window titlebar */}
                  <div className="h-5 bg-slate-900 border-b border-card-bg px-2 flex items-center justify-between">
                    <div className="flex space-x-1.5">
                      <div className="w-2 h-2 rounded-full bg-red-500/80" />
                      <div className="w-2 h-2 rounded-full bg-yellow-500/80" />
                      <div className="w-2 h-2 rounded-full bg-green-500/80" />
                    </div>
                    <div className="text-[9px] font-mono text-slate-500 text-center w-28 bg-slate-950 rounded py-0.5 truncate uppercase tracking-widest font-sans">
                      {activeTemplate}.bytevivid.com.br
                    </div>
                    <div className="w-6" />
                  </div>

                  {/* Simulated site content */}
                  <div className={`flex-1 bg-gradient-to-b ${current.bgGradient} p-3 text-white flex flex-col justify-between transition-all duration-500 relative overflow-hidden`}>
                    
                    {/* Tiny header */}
                    <div className="flex justify-between items-center border-b border-white/5 pb-2">
                      <span className="text-[10px] font-display font-extrabold tracking-tight text-white flex items-center gap-1">
                        <span className={`w-1.5 h-1.5 rounded-full ${current.primaryColor}`} />
                        {current.name}
                      </span>
                      <span className="text-[8px] opacity-75 hidden sm:inline-block font-sans">
                        Contato • Serviços
                      </span>
                    </div>

                    {/* Tiny hero */}
                    <div className="my-auto py-2 text-center max-w-[240px] mx-auto">
                      <span className="inline-block text-[8px] px-1.5 py-0.5 rounded-full bg-white/10 text-white mb-1.5">
                        {current.badge}
                      </span>
                      <h4 className="text-xs sm:text-sm font-display font-bold leading-tight text-white mb-1">
                        {current.heroText}
                      </h4>
                      <p className="text-[8px] opacity-80 mb-2 font-sans">
                        {current.tagline}
                      </p>
                      <button className={`px-2.5 py-1 rounded text-[8px] font-bold text-white ${current.primaryColor} shadow-md transition-colors`}>
                        {current.buttonText}
                      </button>
                    </div>

                    {/* Tiny footer / reviews */}
                    <div className="grid grid-cols-2 gap-2 border-t border-white/5 pt-1.5 text-left">
                      <div className="text-[7px] opacity-75">
                        ✅ {current.feature1}
                      </div>
                      <div className="text-[7px] opacity-75">
                        ✅ {current.feature2}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Notebook bottom stand */}
                <div className="absolute -bottom-3 left-[-6%] w-[112%] h-3 bg-zinc-700 border-t border-zinc-500 rounded-b-xl shadow-lg flex justify-center">
                  <div className="w-16 h-1 bg-zinc-900 rounded-b-md" />
                </div>
              </div>

              {/* 2. Tablet Mockup (Overlapping Left-Bottom) */}
              <div className="absolute bottom-[-10px] left-0 w-[42%] aspect-[3/4] bg-zinc-800 rounded-2xl p-[3px] shadow-2xl border border-zinc-700/80 hover:translate-y-[-5px] transition-transform duration-300">
                <div className="w-full h-full bg-slate-950 rounded-[13px] overflow-hidden border border-zinc-950 flex flex-col">
                  
                  {/* Top bezel and tiny camera */}
                  <div className="h-3 bg-slate-900 flex items-center justify-center">
                    <div className="w-1 h-1 rounded-full bg-slate-800" />
                  </div>

                  {/* Simulated site scaled content */}
                  <div className={`flex-1 bg-gradient-to-b ${current.bgGradient} p-2.5 text-white flex flex-col justify-between transition-all duration-500 relative overflow-hidden`}>
                    <div className="flex justify-between items-center">
                      <span className="text-[7px] font-display font-extrabold text-white">
                        {current.name}
                      </span>
                      <span className="text-[6px] opacity-80 px-1 py-0.2 bg-white/15 rounded font-mono">
                        MENU
                      </span>
                    </div>

                    <div className="my-auto py-1 text-center">
                      <h4 className="text-[9px] font-display font-extrabold leading-tight text-white mb-0.5">
                        {current.heroText}
                      </h4>
                      <p className="text-[6px] opacity-75 mb-1 bg-slate-900/30 py-0.5 rounded">
                        {current.tagline}
                      </p>
                      <button className={`w-full py-0.5 rounded text-[6px] font-bold text-white ${current.primaryColor}`}>
                        {current.buttonText}
                      </button>
                    </div>

                    <div className="text-[5.5px] opacity-80 text-center">
                      ⭐ Alta qualidade e suporte garantido
                    </div>
                  </div>
                  
                  {/* Physical home button bar indicator */}
                  <div className="h-1.5 bg-slate-900 flex items-center justify-center">
                    <div className="w-8 h-[2px] bg-zinc-700 rounded-full" />
                  </div>
                </div>
              </div>

              {/* 3. Smartphone Mockup (Overlapping Right-Bottom) */}
              <div className="absolute bottom-[-24px] right-2 w-[25%] aspect-[1/2] bg-zinc-800 rounded-2xl p-[2.5px] shadow-2xl border border-zinc-700/80 hover:translate-y-[-5px] transition-transform duration-300">
                <div className="w-full h-full bg-slate-950 rounded-[13px] overflow-hidden border border-zinc-950 flex flex-col">
                  
                  {/* Simulated speaker & camera notch */}
                  <div className="h-3 bg-slate-900 flex items-center justify-center relative">
                    <div className="w-10 h-1.5 bg-black rounded-full flex justify-between px-2 items-center">
                      <div className="w-4 h-[1px] bg-zinc-700" />
                      <div className="w-1 h-1 bg-zinc-800 rounded-full" />
                    </div>
                  </div>

                  {/* Simulated mobile dynamic responsive site */}
                  <div className={`flex-1 bg-gradient-to-b ${current.bgGradient} p-2 text-white flex flex-col justify-between transition-all duration-500 relative overflow-hidden`}>
                    {/* Simple Hamburger icon top */}
                    <div className="flex justify-between items-center text-[6px]">
                      <span className="font-display font-extrabold">{current.name}</span>
                      <div className="w-2.5 h-2 flex flex-col justify-between">
                        <span className="w-full h-[1px] bg-white" />
                        <span className="w-full h-[1px] bg-white" />
                        <span className="w-full h-[1px] bg-white" />
                      </div>
                    </div>

                    <div className="text-center py-2">
                      <h4 className="text-[7.5px] font-display font-bold leading-tight mb-1 text-white">
                        Presença Digital Forte
                      </h4>
                      <p className="text-[5px] opacity-85 mb-1.5">
                        100% Otimizado
                      </p>
                      <a href="https://wa.me/5513996342640" target="_blank" rel="noreferrer" className={`inline-block w-full py-0.5 rounded text-[5px] font-extrabold text-white text-center ${current.primaryColor}`}>
                        ⚡ Chamar WhatsApp
                      </a>
                    </div>

                    <div className="text-[4px] text-center opacity-70">
                      ⚡ Site 100% responsivo
                    </div>
                  </div>
                  
                  {/* Home indicator bar */}
                  <div className="h-[3px] bg-slate-900 flex items-center justify-center">
                    <div className="w-6 h-[1.5px] bg-zinc-600 rounded-full" />
                  </div>
                </div>
              </div>

            </div>

            {/* Design Callout Indicator beneath the mockups */}
            <div className="mt-8 flex items-center space-x-2 text-xs text-text-secondary bg-slate-900/60 border border-card-bg/60 px-4 py-2 rounded-xl backdrop-blur-sm shadow-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-green opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-green"></span>
              </span>
              <span>Clique nos botões acima para ver versões de sites reais</span>
            </div>

          </div>
          
        </div>
      </div>
    </section>
  );
}
