import { Check, Flame, ShieldCheck, HeartHandshake, Smile, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export default function Pricing() {
  const planDetails = [
    "Site profissional e moderno",
    "Hospedagem de alta velocidade",
    "Suporte técnico incluso",
    "Atualizações básicas inclusas",
    "WhatsApp integrado estrategicamente",
    "100% responsivo (Celular e PC)",
    "Certificado SSL de segurança (HTTPS)",
    "Formulário de contato integrado",
  ];

  return (
    <section id="planos" className="py-24 bg-bg-primary relative overflow-hidden">
      {/* Background shape */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-brand-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-xs font-semibold text-brand-secondary mb-4"
          >
            <Flame className="h-3.5 w-3.5 text-orange-500 animate-pulse" />
            <span>O Melhor Custo-Benefício do Brasil</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight text-white"
          >
            Plano ByteVivid
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-sans text-base sm:text-lg text-text-secondary mt-4 leading-relaxed"
          >
            Sem contratos longos, fidelidades abusivas ou surpresas. Tudo o que você precisa para alavancar suas vendas digitais em uma assinatura mensal simples.
          </motion.p>
        </div>

        {/* Pricing Layout: Cost comparison & Major Pricing Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-5xl mx-auto">
          
          {/* Comparison Cards / Why Subscription makes sense (Left) */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            <h3 className="font-display font-bold text-2xl text-white tracking-tight">
              A Conta é Simples. <br />
              <span className="text-brand-secondary">Veja quanto você economiza:</span>
            </h3>
            
            {/* Traditional Agency cost Card */}
            <div className="bg-slate-900/50 border border-card-bg/60 rounded-2xl p-5 relative overflow-hidden">
              <span className="text-xs uppercase font-mono font-extrabold text-red-500 tracking-wider">Agência Tradicional</span>
              <div className="font-display font-semibold text-xl text-slate-400 mt-2">Até R$ 3.000,00</div>
              <p className="text-xs text-text-secondary mt-1 font-sans">Cobrado logo na entrada de desenvolvimento, mais mensalidade de hospedagem à parte (R$ 150/mês) e taxas absurdas por cada suporte.</p>
              <div className="mt-3 border-t border-card-bg/40 pt-2 text-xs font-mono font-medium text-red-400">
                ⚠️ Custo de entrada altíssimo + burocracia
              </div>
            </div>

            {/* Our cost card vs Traditional */}
            <div className="bg-gradient-to-tr from-brand-primary/10 to-slate-900 border border-brand-primary/40 rounded-2xl p-5 relative overflow-hidden shadow-md shadow-brand-primary/5">
              <span className="inline-flex items-center space-x-1.5 text-xs uppercase font-mono font-bold text-brand-secondary tracking-wider">
                <Sparkles className="h-3 w-3" />
                <span>Assinatura ByteVivid</span>
              </span>
              <div className="font-display font-extrabold text-2xl text-white mt-2">Apenas R$ 100/mês</div>
              <p className="text-xs text-brand-secondary mt-1 font-sans">Sem taxa de entrada, com suporte total no WhatsApp e alterações sempre que você precisar, inclusas no plano.</p>
              <div className="mt-3 border-t border-brand-primary/20 pt-2 text-xs font-mono font-bold text-accent-green">
                ⭐ Economia de R$ 2.800 logo de início!
              </div>
            </div>

            {/* Quick Guarantees or Badges */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="flex items-center space-x-2 text-xs text-text-secondary bg-slate-900/40 p-3 rounded-xl border border-card-bg/30">
                <ShieldCheck className="h-5 w-5 text-accent-green shrink-0" />
                <span>Sem Fidelidades ou Multas</span>
              </div>
              <div className="flex items-center space-x-2 text-xs text-text-secondary bg-slate-900/40 p-3 rounded-xl border border-card-bg/30">
                <HeartHandshake className="h-5 w-5 text-brand-secondary shrink-0" />
                <span>Atendimento Direto</span>
              </div>
            </div>
          </div>

          {/* Golden Main Plan Card (Right) */}
          <div className="lg:col-span-7 relative">
            
            {/* Radiant Background Border Light for Highlight */}
            <div className="absolute -inset-1 bg-gradient-to-r from-brand-primary to-brand-secondary rounded-3xl blur-[4px] opacity-75 animate-pulse" />
            
            <div className="relative bg-slate-900/95 border border-brand-primary/30 rounded-3xl p-8 sm:p-10 shadow-2xl flex flex-col justify-between">
              
              {/* Top Banner Tag */}
              <div className="absolute top-4 right-4 sm:top-5 sm:right-5 flex flex-col gap-1.5 items-end">
                <span className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-mono text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-inner animate-pulse">
                  RECOMENDADO
                </span>
                <span className="bg-slate-800 border border-card-bg text-accent-green font-sans text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                  Sem taxa de entrada
                </span>
              </div>

              <div>
                <span className="text-text-secondary text-sm font-semibold tracking-wider font-mono uppercase bg-slate-800 border border-slate-700/50 px-3 py-1 rounded-lg">
                  Plano Completo
                </span>

                {/* Price Display */}
                <div className="mt-8 flex items-baseline">
                  <span className="text-text-secondary text-xl font-medium font-sans">R$</span>
                  <span className="font-display font-extrabold text-5xl sm:text-6xl text-white tracking-tight ml-1">100</span>
                  <span className="text-text-secondary text-lg font-medium font-sans ml-2">/mês</span>
                </div>
                
                <p className="font-sans text-xs text-text-secondary mt-3 leading-relaxed">
                  Sem taxas de entrada. Assinatura mensal recorrente simples. Você pode cancelar quando quiser, sem burocracias.
                </p>

                {/* Horizontal line */}
                <div className="h-[1px] bg-slate-800 my-8" />

                {/* Features list */}
                <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-5">Tudo o que está incluído:</h4>
                <ul className="space-y-3.5 mb-10">
                  {planDetails.map((detail, idx) => (
                    <li key={idx} className="flex items-start space-x-3 text-sm text-text-secondary">
                      <div className="h-5 w-5 rounded-md bg-accent-green/10 flex items-center justify-center text-accent-green shrink-0 mt-0.5">
                        <Check className="h-3.5 w-3.5 stroke-[3px]" />
                      </div>
                      <span className="font-sans font-medium">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Big Button */}
              <div className="space-y-4">
                <a
                  id="pricing-cta-start"
                  href="#contato"
                  className="flex items-center justify-center w-full py-4.5 rounded-2xl text-base font-extrabold text-white bg-gradient-to-r from-blue-600 to-brand-primary shadow-xl shadow-brand-primary/20 hover:from-blue-700 hover:to-blue-600 hover:scale-[1.01] transition-all duration-200"
                >
                  🚀 Quero Começar Meu Site
                </a>
                
                {/* Secondary badges under pricing button */}
                <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-xs font-medium text-text-secondary text-center pt-2">
                  <span className="flex items-center gap-1.5">
                    🛡️ SSL de segurança incluso
                  </span>
                  <span className="flex items-center gap-1.5">
                    ⚡ Sem burocracia ou papelada
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
