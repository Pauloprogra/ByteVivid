import { PROJECTS } from "../data";
import { Project } from "../types";
import { ExternalLink, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export default function Portfolio() {
  const handleOpenProject = (project: Project) => {
    window.open(project.demoUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="portfoliogrid" className="py-24 bg-bg-secondary relative overflow-hidden">
      {/* Background shape */}
      <div className="absolute top-0 right-10 w-96 h-96 bg-brand-secondary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-secondary/10 border border-brand-secondary/20 text-xs font-semibold text-brand-secondary mb-4"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Casos de Sucesso ByteVivid</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight text-white gap-2"
          >
            Alguns Projetos Entregues
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-sans text-base sm:text-lg text-text-secondary mt-4 leading-relaxed"
          >
            Navegue por sites reais que criamos para nossos clientes de assinatura. Rapidez, alto impacto visual e focados em gerar contatos e vendas pelo WhatsApp.
          </motion.p>
        </div>

        {/* Portfolio Grid */}
        <div id="projects-showcase-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="bg-card-bg border border-card-bg/60 rounded-3xl overflow-hidden group hover:border-brand-primary/30 transition-all duration-300 shadow-xl flex flex-col justify-between"
            >
              {/* Product Layout Image Card */}
              <div className="relative overflow-hidden aspect-[4/3] bg-slate-950">
                {/* Visual Image backdrop */}
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlying gradient cover with glass action buttons */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button
                    id={`btn-open-${project.id}`}
                    onClick={() => handleOpenProject(project)}
                    className="flex items-center space-x-1.5 px-5 py-2.5 bg-brand-primary hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer"
                  >
                    <span>Simular Site Ativo ⚡</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="absolute bottom-3 left-3 flex flex-wrap gap-1">
                  {project.tags.slice(0, 2).map((tag) => (
                    <span key={tag} className="bg-slate-900/80 backdrop-blur-sm text-brand-secondary text-[10px] font-mono font-bold px-2 py-0.5 rounded-md border border-card-bg/50">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Text info and Category */}
              <div className="p-6">
                <span className="text-[11px] font-mono font-extrabold text-brand-secondary uppercase tracking-widest block mb-1">
                  {project.category}
                </span>
                <h3 className="font-display font-bold text-lg text-white group-hover:text-brand-secondary transition-colors duration-200">
                  {project.title}
                </h3>
                
                {/* Mini Features Checklist */}
                <div className="mt-4 space-y-1.5">
                  {project.features.slice(0, 2).map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center space-x-1.5 text-xs text-text-secondary">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent-green" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Primary Button to trigger simulated layout */}
                <button
                  id={`view-proj-btn-${project.id}`}
                  onClick={() => handleOpenProject(project)}
                  className="mt-6 flex items-center justify-center space-x-1.5 w-full py-3 bg-slate-900 hover:bg-slate-800 border border-card-bg hover:border-brand-primary/20 text-text-secondary hover:text-white font-bold text-xs rounded-2xl transition-all cursor-pointer"
                >
                  <span>Simular Site ⚡</span>
                  <ExternalLink className="h-3 w-3" />
                </button>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
