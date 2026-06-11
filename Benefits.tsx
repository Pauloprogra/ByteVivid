import { BENEFITS } from "../data";
import { LucideIcon } from "./LucideIcon";
import { Sparkles } from "lucide-react";
import { motion } from "motion/react";

export default function Benefits() {
  return (
    <section id="beneficios" className="py-24 bg-bg-primary relative overflow-hidden">
      {/* Background visual accents */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-secondary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-secondary/10 border border-brand-secondary/20 text-xs font-semibold text-brand-secondary mb-4"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Vantagens Reais para o Seu Negócio</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight text-white animate-fade-in"
          >
            Por Que Ter Um Site Profissional?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-sans text-base sm:text-lg text-text-secondary mt-4 leading-relaxed"
          >
            Uma página comercial estruturada de forma estratégica se torna o profissional de vendas mais eficiente e econômico da sua equipe.
          </motion.p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BENEFITS.map((benefit, idx) => (
            <motion.div
              key={benefit.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-card-bg border border-card-bg/60 hover:border-brand-primary/30 rounded-2xl p-8 transition-all duration-300 relative group overflow-hidden"
            >
              {/* Card visual feedback - border glow overlay */}
              <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-brand-primary to-brand-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="h-12 w-12 rounded-xl bg-brand-primary/10 text-brand-secondary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-brand-primary/10">
                <LucideIcon name={benefit.icon} className="h-6 w-6 text-brand-secondary" />
              </div>

              <h3 className="font-display font-bold text-xl text-white mb-3">
                {benefit.title}
              </h3>

              <p className="font-sans text-sm text-text-secondary leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
