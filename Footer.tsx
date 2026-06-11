import { Instagram, Facebook, MessageSquare, ArrowUp, Zap } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = 2026;

  return (
    <footer id="main-footer" className="bg-bg-secondary border-t border-card-bg pt-16 pb-8 relative overflow-hidden">
      
      {/* Background visual element */}
      <div className="absolute bottom-0 right-10 w-72 h-72 bg-brand-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-12 border-b border-card-bg/50">
          
          {/* Logo & Company descriptions */}
          <div className="md:col-span-5 flex flex-col space-y-4">
            <div className="flex items-center space-x-2">
              <div className="h-9 w-9 rounded-lg bg-gradient-to-tr from-brand-primary to-brand-secondary flex items-center justify-center text-white font-bold text-lg shadow-md shadow-brand-primary/20">
                B
              </div>
              <span className="font-display font-extrabold text-xl tracking-tight text-white">
                Byte<span className="text-brand-primary">Vivid</span>
              </span>
            </div>
            
            <p className="font-sans text-sm text-text-secondary max-w-sm leading-relaxed">
              Criação de sites profissionais premium por assinatura para pequenos negócios, autônomos, prestadores de serviços e empresas locais que buscam faturar mais na internet.
            </p>
          </div>

          {/* Quick links columns */}
          <div className="md:col-span-4 md:col-start-7 flex flex-col space-y-4">
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider">Links Rápidos</h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              <a href="#" className="font-sans text-xs text-text-secondary hover:text-white hover:translate-x-0.5 transition-all">Início</a>
              <a href="#beneficios" className="font-sans text-xs text-text-secondary hover:text-white hover:translate-x-0.5 transition-all">Benefícios</a>
              <a href="#servicos" className="font-sans text-xs text-text-secondary hover:text-white hover:translate-x-0.5 transition-all">Serviços</a>
              <a href="#planos" className="font-sans text-xs text-text-secondary hover:text-white hover:translate-x-0.5 transition-all">Planos</a>
              <a href="#depoimentos" className="font-sans text-xs text-text-secondary hover:text-white hover:translate-x-0.5 transition-all">Depoimentos</a>
              <a href="#faq" className="font-sans text-xs text-text-secondary hover:text-white hover:translate-x-0.5 transition-all">FAQ</a>
              <a href="#contato" className="font-sans text-xs text-text-secondary hover:text-white hover:translate-x-0.5 transition-all">Contato</a>
            </div>
          </div>

          {/* Connected Socials */}
          <div className="md:col-span-2 flex flex-col space-y-4">
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider">Redes Sociais</h4>
            <div className="flex space-x-3.5">
              <a
                id="footer-social-instagram"
                href="https://instagram.com/bytevivid"
                target="_blank"
                rel="noreferrer"
                className="h-9 w-9 bg-slate-900 border border-card-bg rounded-lg flex items-center justify-center text-text-secondary hover:text-white hover:border-pink-500/30 transition-all"
                title="Instagram"
              >
                <Instagram className="h-4.5 w-4.5 text-pink-500" />
              </a>
              <a
                id="footer-social-facebook"
                href="https://facebook.com/bytevivid"
                target="_blank"
                rel="noreferrer"
                className="h-9 w-9 bg-slate-900 border border-card-bg rounded-lg flex items-center justify-center text-text-secondary hover:text-white hover:border-blue-500/30 transition-all"
                title="Facebook"
              >
                <Facebook className="h-4.5 w-4.5 text-blue-500" />
              </a>
              <a
                id="footer-social-whatsapp"
                href="https://wa.me/5513996342640"
                target="_blank"
                rel="noreferrer"
                className="h-9 w-9 bg-slate-900 border border-card-bg rounded-lg flex items-center justify-center text-text-secondary hover:text-white hover:border-accent-green/30 transition-all"
                title="WhatsApp"
              >
                <MessageSquare className="h-4.5 w-4.5 text-accent-green" />
              </a>
            </div>
          </div>

        </div>

        {/* Copy information, terms and go to top button */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-text-secondary text-center sm:text-left leading-relaxed">
            <p>© {currentYear} ByteVivid. Todos os direitos reservados.</p>
            <p className="mt-1 text-[10px] opacity-75">
              CNPJ: 00.000.000/0001-00 • Termos de Uso • Política de Privacidade • Feito com <Zap className="h-3 w-3 inline text-amber-500" /> pela ByteVivid
            </p>
          </div>

          <button
            id="footer-scroll-top"
            onClick={scrollToTop}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-card-bg text-text-secondary hover:text-white text-xs font-semibold flex items-center space-x-1.5 transition-colors shadow"
          >
            <span>Voltar ao topo</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
