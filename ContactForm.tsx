import { useState, FormEvent } from "react";
import { MessageSquare, Instagram, Facebook, Mail, Phone, Building2, User, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function ContactForm() {
  const [nome, setNome] = useState("");
  const [empresa, setEmpresa] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [mensagem, setMensagem] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (!nome || !whatsapp || !email || !mensagem) {
      setError("Por favor, preencha todos os campos obrigatórios (*).");
      return;
    }

    setLoading(true);

    // Simulate database/API submission with sweet animations
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1500);
  };

  const formattedWhatsappMessage = () => {
    const textMessage = `Ol%C3%A1%2C+meu+nome+%C3%A9+${encodeURIComponent(nome)}%20${empresa ? `da+empresa+${encodeURIComponent(empresa)}` : ""}.+Acabei+de+enviar+um+interesse+no+site+por+assinatura%3A%20%22${encodeURIComponent(mensagem)}%22.+Gostaria+de+dar+in%C3%ADcio%21`;
    return `https://wa.me/5513996342640?text=${textMessage}`;
  };

  return (
    <section id="contato" className="py-24 bg-bg-primary relative overflow-hidden">
      {/* Background shape */}
      <div className="absolute bottom-0 left-10 w-[450px] h-[450px] bg-brand-primary/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-xs font-semibold text-brand-secondary mb-4"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>Atendimento Humanizado Rápido</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight text-white animate-fade-in"
          >
            Vamos Conversar?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-sans text-base sm:text-lg text-text-secondary mt-4 leading-relaxed"
          >
            Preencha o formulário e nossa equipe entrará em contato para alinhar os detalhes do seu novo site.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
          
          {/* Detailed information alongside form (Left column - 5 cols) */}
          <div className="lg:col-span-5 flex flex-col space-y-8">
            <div className="bg-gradient-to-tr from-slate-900 via-slate-950/40 to-slate-900 border border-card-bg/60 rounded-3xl p-8 shadow-xl">
              <h3 className="font-display font-bold text-xl text-white mb-6">Informações de Contato</h3>
              
              <ul className="space-y-6">
                
                <li className="flex items-start space-x-4">
                  <div className="h-10 w-10 rounded-xl bg-brand-primary/10 flex items-center justify-center text-brand-secondary shrink-0 border border-brand-primary/5">
                    <MessageSquare className="h-5 w-5 text-accent-green" />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-sm text-text-secondary">WhatsApp</h4>
                    <p className="font-sans text-base text-white mt-0.5">(13) 99634-2640</p>
                    <span className="text-xs text-text-secondary">Respostas em menos de 15 minutos</span>
                  </div>
                </li>

                <li className="flex items-start space-x-4">
                  <div className="h-10 w-10 rounded-xl bg-brand-primary/10 flex items-center justify-center text-brand-secondary shrink-0 border border-brand-primary/5">
                    <Mail className="h-5 w-5 text-brand-secondary" />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-sm text-text-secondary">E-mail Comercial</h4>
                    <p className="font-sans text-base text-white mt-0.5">bytevividcontato@gmail.com</p>
                    <span className="text-xs text-text-secondary">Envie propostas ou parcerias</span>
                  </div>
                </li>

              </ul>
            </div>

            {/* Social channels layout cards */}
            <div className="bg-slate-900/40 border border-card-bg/50 p-6 rounded-2xl flex items-center justify-around">
              <a
                id="social-instagram"
                href="https://instagram.com/bytevivid"
                target="_blank"
                rel="noreferrer"
                className="p-3.5 rounded-full bg-slate-900 border border-card-bg text-text-secondary hover:text-white hover:border-brand-secondary/30 hover:scale-110 active:scale-95 transition-all text-center flex items-center gap-2 text-xs font-semibold"
              >
                <Instagram className="h-4.5 w-4.5 text-pink-500" />
                <span>Instagram</span>
              </a>

              <a
                id="social-facebook"
                href="https://facebook.com/bytevivid"
                target="_blank"
                rel="noreferrer"
                className="p-3.5 rounded-full bg-slate-900 border border-card-bg text-text-secondary hover:text-white hover:border-brand-primary/30 hover:scale-110 active:scale-95 transition-all text-center flex items-center gap-2 text-xs font-semibold"
              >
                <Facebook className="h-4.5 w-4.5 text-blue-500" />
                <span>Facebook</span>
              </a>
            </div>
          </div>

          {/* Interactive Form Panel (Right column - 7 cols) */}
          <div className="lg:col-span-7 bg-slate-900/40 border border-card-bg rounded-3xl p-8 sm:p-10 shadow-xl relative overflow-hidden">
            
            <AnimatePresence mode="wait">
              {!success ? (
                <motion.form
                  key="contact-form"
                  id="contact-form-element"
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {error && (
                    <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 flex items-center space-x-3 text-red-400 text-sm">
                      <AlertCircle className="h-5 w-5 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* User name input */}
                    <div className="space-y-2">
                      <label htmlFor="nome-input" className="block text-xs font-bold uppercase tracking-wider text-text-secondary font-mono">
                        Seu Nome *
                      </label>
                      <div className="relative">
                        <User className="absolute left-4 top-3.5 h-5 w-5 text-slate-500" />
                        <input
                          id="nome-input"
                          type="text"
                          required
                          value={nome}
                          onChange={(e) => setNome(e.target.value)}
                          placeholder="Ex: João Silva"
                          className="w-full bg-slate-950 border border-card-bg focus:border-brand-primary rounded-xl py-3 pl-12 pr-4 text-sm text-white placeholder-slate-500 outline-none transition-all"
                        />
                      </div>
                    </div>

                    {/* Company name input */}
                    <div className="space-y-2">
                      <label htmlFor="empresa-input" className="block text-xs font-bold uppercase tracking-wider text-text-secondary font-mono">
                        Nome da Empresa
                      </label>
                      <div className="relative">
                        <Building2 className="absolute left-4 top-3.5 h-5 w-5 text-slate-500" />
                        <input
                          id="empresa-input"
                          type="text"
                          value={empresa}
                          onChange={(e) => setEmpresa(e.target.value)}
                          placeholder="Ex: Oficina do João"
                          className="w-full bg-slate-950 border border-card-bg focus:border-brand-primary rounded-xl py-3 pl-12 pr-4 text-sm text-white placeholder-slate-500 outline-none transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* WhatsApp phone number input */}
                    <div className="space-y-2">
                      <label htmlFor="whatsapp-input" className="block text-xs font-bold uppercase tracking-wider text-text-secondary font-mono">
                        WhatsApp (Celular) *
                      </label>
                      <div className="relative">
                        <span className="absolute left-4 top-3.5 h-5 w-5 text-slate-500 text-sm font-semibold font-mono">+55</span>
                        <input
                          id="whatsapp-input"
                          type="tel"
                          required
                          value={whatsapp}
                          onChange={(e) => setWhatsapp(e.target.value)}
                          placeholder="(13) 99634-2640"
                          className="w-full bg-slate-950 border border-card-bg focus:border-brand-primary rounded-xl py-3 pl-14 pr-4 text-sm text-white placeholder-slate-500 outline-none transition-all"
                        />
                      </div>
                    </div>

                    {/* Email input */}
                    <div className="space-y-2">
                      <label htmlFor="email-input" className="block text-xs font-bold uppercase tracking-wider text-text-secondary font-mono">
                        Seu Melhor E-mail *
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-3.5 h-5 w-5 text-slate-500" />
                        <input
                          id="email-input"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Ex: joao@gmail.com"
                          className="w-full bg-slate-950 border border-card-bg focus:border-brand-primary rounded-xl py-3 pl-12 pr-4 text-sm text-white placeholder-slate-500 outline-none transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Message body text */}
                  <div className="space-y-2">
                    <label htmlFor="mensagem-input" className="block text-xs font-bold uppercase tracking-wider text-text-secondary font-mono">
                      Conte sobre seu negócio & escopo desejado *
                    </label>
                    <textarea
                      id="mensagem-input"
                      rows={4}
                      required
                      value={mensagem}
                      onChange={(e) => setMensagem(e.target.value)}
                      placeholder="Ex: Olá, tenho uma oficina mecânica em Porto Alegre e gostaria de um site simples para captar contatos no WhatsApp..."
                      className="w-full bg-slate-950 border border-card-bg focus:border-brand-primary rounded-xl p-4 text-sm text-white placeholder-slate-500 outline-none transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    id="submit-contact-form"
                    type="submit"
                    disabled={loading}
                    className="flex items-center justify-center space-x-2 w-full py-4 bg-brand-primary hover:bg-blue-700 text-white font-extrabold text-base rounded-xl transition-all shadow-lg shadow-brand-primary/20 hover:scale-[1.01] disabled:opacity-55 disabled:scale-100"
                  >
                    {loading ? (
                      <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>Solicitar Meu Site</span>
                        <Send className="h-4.5 w-4.5" />
                      </>
                    )}
                  </button>

                  <p className="text-[10px] text-text-secondary text-center">
                    🔒 Suas informações estão 100% protegidas e serão usadas estritamente para o contato comercial da ByteVivid.
                  </p>
                </motion.form>
              ) : (
                <motion.div
                  key="success-receipt"
                  id="success-receipt-screen"
                  className="text-center py-8 flex flex-col items-center"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <div className="h-16 w-16 bg-accent-green/10 border-2 border-accent-green/20 text-accent-green flex items-center justify-center rounded-3xl mb-6 shadow-lg animate-bounce">
                    <CheckCircle2 className="h-8 w-8 stroke-[2.5]" />
                  </div>

                  <h3 className="font-display font-extrabold text-2xl text-white mb-2">
                    Pedido Enviado com Sucesso!
                  </h3>
                  
                  <p className="text-text-secondary text-sm max-w-sm mb-8 font-sans leading-relaxed">
                    Muito obrigado, <strong className="text-white">{nome}</strong>! Nossa equipe de designers já foi notificada sobre a empresa <strong className="text-white">{empresa || "seu negócio"}</strong>.
                  </p>

                  {/* Direct checkout call to action via Custom Compiled WhatsApp link */}
                  <div className="bg-slate-950/80 border border-card-bg/60 p-6 rounded-2xl max-w-sm w-full mb-8 text-left space-y-4">
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">⚡ Acelere seu Atendimento</h4>
                    <p className="text-xs text-text-secondary">
                      Clique no botão abaixo para redirecionar suas informações direto para nosso WhatsApp comercial e iniciar imediatamente o briefing!
                    </p>
                    
                    <a
                      id="whatsapp-receipt-redirect"
                      href={formattedWhatsappMessage()}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center space-x-2 w-full py-3 bg-accent-green hover:bg-emerald-600 text-white font-extrabold text-xs rounded-xl shadow-lg transition-transform hover:scale-[1.02]"
                    >
                      <MessageSquare className="h-4 w-4" />
                      <span>Chamar no WhatsApp Comercial</span>
                    </a>
                  </div>

                  <button
                    id="reset-form-btn"
                    onClick={() => {
                      setSuccess(false);
                      setNome("");
                      setEmpresa("");
                      setWhatsapp("");
                      setEmail("");
                      setMensagem("");
                    }}
                    className="text-xs text-brand-secondary hover:text-white underline font-semibold transition-colors"
                  >
                    Enviar outra solicitação
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>
      </div>
    </section>
  );
}
