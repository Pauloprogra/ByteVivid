import { AlertTriangle, XCircle, ArrowRight, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

export default function Problems() {
  const problems = [
    {
      title: "Não possui site",
      desc: "Quem pesquisa pelo seu serviço no Google acaba caindo no site do seu principal concorrente."
    },
    {
      title: "Depende apenas de redes sociais",
      desc: "O algoritmo muda toda hora, o engajamento cai e você fica refém de redes que não são suas."
    },
    {
      title: "Falta credibilidade",
      desc: "Perfis amadores transmitem insegurança. Bons clientes escolhem negócios que parecem profissionais."
    },
    {
      title: "Dificuldade para receber contatos",
      desc: "O cliente entra no seu perfil e não acha um botão fácil para tirar dúvidas ou fazer agendamento."
    },
    {
      title: "Pouca presença online",
      desc: "Sua marca é invisível no principal canal de buscas do mundo, limitando o crescimento."
    },
  ];

  return (
    <section id="problemas" className="py-24 bg-bg-secondary relative overflow-hidden">
      {/* Background shape */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-red-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-xs font-semibold text-red-400 mb-4"
          >
            <AlertTriangle className="h-3.5 w-3.5" />
            <span>O Custo da Invisibilidade</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight text-white"
          >
            Sua Empresa Está Perdendo Clientes?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-sans text-base sm:text-lg text-text-secondary mt-4"
          >
            Se o seu negócio não tem um endereço oficial na internet hoje, você está deixando dinheiro na mesa.
          </motion.p>
        </div>

        {/* Problems Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-16">
          {problems.map((prob, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-card-bg/50 border border-card-bg hover:border-red-500/20 rounded-2xl p-6 transition-all duration-300 card-hover-effect flex flex-col justify-between"
            >
              <div>
                <div className="h-10 w-10 rounded-xl bg-red-500/10 flex items-center justify-center text-red-500 mb-5 shadow-inner">
                  <XCircle className="h-5 w-5" />
                </div>
                <h3 className="font-display font-bold text-lg text-white mb-2">
                  {prob.title}
                </h3>
                <p className="font-sans text-sm text-text-secondary leading-relaxed">
                  {prob.desc}
                </p>
              </div>
              <div className="mt-4 text-[10px] uppercase font-mono font-bold tracking-widest text-red-500/60">
                ❌ Negócio Invisível
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Resolution Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-tr from-slate-900 via-blue-950/40 to-slate-900 border border-brand-primary/30 rounded-3xl p-8 sm:p-10 max-w-4xl mx-auto relative overflow-hidden shadow-2xl"
        >
          {/* Decorative spotlight radial glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/20 rounded-full blur-[80px]" />
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-left">
              <div className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-accent-green/10 text-accent-green text-[10px] font-bold uppercase tracking-wider mb-3">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Nós Resolvemos Tudo Isso</span>
              </div>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
                ByteVivid cuida de tudo para você.
              </h3>
              <p className="font-sans text-sm sm:text-base text-text-secondary mt-2 max-w-xl leading-relaxed">
                Nós criamos, hospedamos, mantemos e atualizamos o seu site profissional. Tudo incluso em uma assinatura simples, descompromissada e de fácil manutenção para que você foque apenas em atender seus novos clientes.
              </p>
            </div>
            
            <a
              id="problems-cta-solucionar"
              href="#planos"
              className="flex items-center space-x-2 px-6 py-3.5 rounded-xl text-base font-bold text-white bg-brand-primary hover:bg-blue-700 shadow-lg shadow-brand-primary/25 transition-all w-full md:w-auto text-center justify-center shrink-0 hover:translate-x-1"
            >
              <span>Quero Solucionar Isso</span>
              <ArrowRight className="h-4.5 w-4.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
