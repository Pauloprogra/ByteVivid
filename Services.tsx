import { SERVICES } from "../data";
import { LucideIcon } from "./LucideIcon";
import { Layers } from "lucide-react";
import { motion } from "motion/react";

export default function Services() {
  return (
    <section id="servicos" className="py-24 bg-bg-secondary relative overflow-hidden">
      {/* Background shape */}
      <div className="absolute top-10 left-1/4 w-[400px] h-[400px] bg-brand-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-xs font-semibold text-brand-secondary mb-4"
          >
            <Layers className="h-3.5 w-3.5" />
            <span>Tudo que sua Empresa Precisa</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight text-white"
          >
            O Que Está Incluso
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-sans text-base sm:text-lg text-text-secondary mt-4 leading-relaxed"
          >
            Sem taxas ocultas, pegadinhas de contrato ou custos adicionais. Uma solução de ponta a ponta para colocar seu negócio na internet e atrair leads qualificados.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((srv, idx) => (
            <motion.div
              key={srv.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-card-bg/60 border border-card-bg hover:border-brand-secondary/30 rounded-2xl p-8 hover:translate-y-[-4px] transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="h-12 w-12 rounded-xl bg-slate-900 border border-card-bg/80 flex items-center justify-center mb-6 group-hover:border-brand-secondary/30 transition-all duration-300">
                  <LucideIcon name={srv.icon} className="h-6 w-6 text-brand-secondary group-hover:scale-110 transition-transform" />
                </div>
                <h3 className="font-display font-bold text-xl text-white mb-3">
                  {srv.title}
                </h3>
                <p className="font-sans text-sm text-text-secondary leading-relaxed">
                  {srv.description}
                </p>
              </div>
              
              <div className="mt-6 pt-4 border-t border-card-bg/40 flex items-center text-xs font-semibold text-brand-secondary">
                <span>Incluso na assinatura</span>
                <span className="ml-1.5 text-[10px] bg-brand-secondary/15 px-2 py-0.5 rounded-full text-brand-secondary font-mono">100% OK</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
