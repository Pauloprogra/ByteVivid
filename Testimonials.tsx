import { useState } from "react";
import { TESTIMONIALS } from "../data";
import { Star, MessageSquareCode, Quote, ArrowLeft, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section id="depoimentos" className="py-24 bg-bg-secondary relative overflow-hidden">
      {/* Background shape */}
      <div className="absolute top-10 right-0 w-[500px] h-[500px] bg-brand-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-accent-green/10 border border-accent-green/20 text-xs font-semibold text-accent-green mb-4"
          >
            <Star className="h-3.5 w-3.5 fill-accent-green" />
            <span>Satisfação de Verdade</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight text-white"
          >
            Nossos Clientes Comentam
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-sans text-base sm:text-lg text-text-secondary mt-4 leading-relaxed"
          >
            Veja o depoimento de empreendedores e profissionais autônomos que transformaram seu faturamento com a ByteVivid.
          </motion.p>
        </div>

        {/* Desktop grid layout & Interactive Slider layout for all devices */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((test, idx) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="bg-card-bg border border-card-bg/60 rounded-3xl p-8 relative flex flex-col justify-between shadow-xl"
            >
              {/* Overlapping quotation watermark */}
              <Quote className="absolute top-6 right-6 h-12 w-12 text-slate-700/20 pointer-events-none" />

              <div>
                {/* 5-star ranking indicator */}
                <div className="flex items-center space-x-1 mb-5">
                  {[...Array(test.rating)].map((_, sIdx) => (
                    <Star key={sIdx} className="h-4.5 w-4.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="font-sans text-base text-slate-300 italic leading-relaxed mb-6">
                  "{test.text}"
                </p>
              </div>

              {/* Avatar and name bottom layout card */}
              <div className="flex items-center space-x-4 border-t border-card-bg/50 pt-5 mt-auto">
                <img
                  src={test.avatarUrl}
                  alt={test.name}
                  className="h-12 w-12 rounded-xl object-cover border border-card-bg shadow"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-display font-bold text-sm text-white">
                    {test.name}
                  </h4>
                  <p className="font-sans text-xs text-brand-secondary">
                    {test.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Google review micro badge */}
        <div className="mt-16 flex items-center justify-center space-x-2 text-xs text-text-secondary">
          <span className="flex items-center text-amber-400 font-bold">
            ★★★★★
          </span>
          <span>Excelente <strong>4.9 / 5</strong> baseado em 256 avaliações de clientes locais no Google</span>
        </div>

      </div>
    </section>
  );
}
