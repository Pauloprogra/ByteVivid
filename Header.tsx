import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Início", href: "#" },
    { label: "Benefícios", href: "#beneficios" },
    { label: "Serviços", href: "#servicos" },
    { label: "Planos", href: "#planos" },
    { label: "Depoimentos", href: "#depoimentos" },
    { label: "FAQ", href: "#faq" },
    { label: "Contato", href: "#contato" },
  ];

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-bg-primary/85 backdrop-blur-md border-b border-card-bg/50 shadow-lg py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            id="logo-link"
            href="#"
            className="flex items-center space-x-2 group focus:outline-none"
          >
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-brand-primary to-brand-secondary flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-brand-primary/20 group-hover:scale-105 transition-transform duration-200">
              B
            </div>
            <span className="font-display font-extrabold text-2xl tracking-tight text-white group-hover:text-brand-secondary transition-colors duration-200">
              Byte<span className="text-brand-primary">Vivid</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav id="desktop-nav" className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                id={`nav-${item.label.toLowerCase()}`}
                href={item.href}
                className="px-3 py-2 rounded-lg font-sans text-sm font-medium text-text-secondary hover:text-white hover:bg-card-bg/40 transition-all duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center space-x-3">
            <a
              id="cta-whatsapp-header"
              href="https://wa.me/5513996342640?text=Ol%C3%A1!+Gostaria+de+saber+mais+sobre+o+site+por+assinatura+da+ByteVivid."
              target="_blank"
              rel="noreferrer"
              className="flex items-center space-x-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-text-secondary hover:text-white bg-card-bg/60 border border-card-bg hover:border-text-secondary/20 transition-all"
            >
              <MessageSquare className="h-4 w-4 text-brand-secondary" />
              <span>WhatsApp</span>
            </a>
            <a
              id="cta-start-header"
              href="#planos"
              className="flex items-center space-x-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-brand-primary shadow-md shadow-brand-primary/20 hover:bg-blue-700 hover:shadow-lg hover:shadow-brand-primary/30 transition-all"
            >
              <span>🚀 Começar Agora</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-text-secondary hover:text-white hover:bg-card-bg focus:outline-none transition-colors"
              aria-label="Abrir menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden bg-bg-secondary border-b border-card-bg mx-4 my-2 rounded-2xl overflow-hidden shadow-xl"
          >
            <div className="px-4 pt-3 pb-6 space-y-2">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  id={`mobile-nav-${item.label.toLowerCase()}`}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 rounded-xl font-sans text-base font-semibold text-text-secondary hover:text-white hover:bg-card-bg/85 transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-4 flex flex-col gap-3 px-4">
                <a
                  id="mobile-cta-whatsapp"
                  href="https://wa.me/5513996342640?text=Ol%C3%A1!+Gostaria+de+saber+mais+sobre+o+site+por+assinatura+da+ByteVivid."
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center space-x-2 w-full py-3 rounded-xl text-sm font-bold text-text-secondary bg-card-bg hover:bg-card-bg/85 border border-card-bg transition-all"
                  onClick={() => setIsOpen(false)}
                >
                  <MessageSquare className="h-4 w-4 text-brand-secondary" />
                  <span>Falar no WhatsApp</span>
                </a>
                <a
                  id="mobile-cta-start"
                  href="#planos"
                  className="flex items-center justify-center w-full py-3.5 rounded-xl text-sm font-bold text-white bg-brand-primary shadow-lg shadow-brand-primary/20 hover:bg-blue-700 transition-all"
                  onClick={() => setIsOpen(false)}
                >
                  <span>🚀 Começar Agora</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
