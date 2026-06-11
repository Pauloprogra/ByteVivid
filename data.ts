import { Benefit, Service, Project, Step, Testimonial, FAQItem } from "./types";

export const BENEFITS: Benefit[] = [
  {
    id: "credibility",
    icon: "ShieldAlert", // We will map these string keys to Lucide icons dynamically
    title: "Credibilidade",
    description: "Passe confiança imediata com um endereço próprio e design digno das grandes empresas do mercado.",
  },
  {
    id: "more-clients",
    icon: "TrendingUp",
    title: "Mais Clientes",
    description: "Um site estruturado para converter visitantes em contatos qualificados e vendas reais todos os dias.",
  },
  {
    id: "whatsapp-integration",
    icon: "MessageSquare",
    title: "WhatsApp Integrado",
    description: "Botões de contato rápido posicionados estrategicamente para facilitar o atendimento do seu cliente.",
  },
  {
    id: "always-on",
    icon: "Clock",
    title: "Funciona 24 Horas",
    description: "Seu negócio aberto para o mundo inteiro, inclusive nos finais de semana e feriados.",
  },
  {
    id: "pro-visual",
    icon: "Layers",
    title: "Visual Profissional",
    description: "Destaque-se de concorrentes genéricos com um visual feito sob medida para seu nicho.",
  },
  {
    id: "responsive",
    icon: "Smartphone",
    title: "Totalmente Responsivo",
    description: "Navegação fluida e rápida em qualquer smartphone, tablet ou computador.",
  },
];

export const SERVICES: Service[] = [
  {
    id: "site-pro",
    icon: "CheckCircle",
    title: "Site Profissional",
    description: "Layout premium, moderno e planejado especificamente para converter visitantes em compradores.",
  },
  {
    id: "hosting",
    icon: "CloudLightning",
    title: "Hospedagem de Alta Performance",
    description: "Servidores em nuvem de ltima geração para garantir que seu site carregue em milissegundos.",
  },
  {
    id: "support",
    icon: "HeartHandshake",
    title: "Suporte Técnico Humanizado",
    description: "Precisa de ajuda? Fale com a gente direto pelo WhatsApp, sem robôs ou filas de espera.",
  },
  {
    id: "updates",
    icon: "RefreshCw",
    title: "Atualizações Inclusas",
    description: "Alterações de textos, fotos, contatos ou informações sem custo adicional ou surpresas no fim do mês.",
  },
  {
    id: "whatsapp-integration-serv",
    icon: "MessageCircleCode",
    title: "Integração WhatsApp",
    description: "Roteamento inteligente de leads e links diretos que levam o cliente ao seu funil comercial em 1 clique.",
  },
  {
    id: "responsive-serv",
    icon: "MonitorSmartphone",
    title: "Responsividade Completa",
    description: "Otimização de layouts para as telas mais modernas e conexões de internet móvel do país.",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "pet-care",
    title: "PetCare - Pet Shop",
    category: "Pet Shop & Clínica",
    imageUrl: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80",
    tags: ["Landing Page", "Pet Shop", "Grooming"],
    features: ["Banho & Tosa", "Consulta Veterinária", "Hospedagem & Táxi Dog"],
    demoUrl: "https://pauloprogra.github.io/PetCare-Pet-SHop/#inicio"
  },
  {
    id: "burguer-house",
    title: "Burguer House",
    category: "Gastronomia & Fast Food",
    imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
    tags: ["Landing Page", "Delivery", "Hambúrguer"],
    features: ["Pedidos via WhatsApp", "Cardápio Completo", "Porções & Delivery"],
    demoUrl: "https://pauloprogra.github.io/Burguer-House/"
  },
  {
    id: "fit-performance",
    title: "Fit Performance",
    category: "Fitness & Saúde",
    imageUrl: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80",
    tags: ["Landing Page", "Performance", "Consultoria"],
    features: ["Treinos Personalizados", "Calculadora de IMC", "Dicas de Nutrição"],
    demoUrl: "https://pauloprogra.github.io/Fit-Perfomance/"
  },
  {
    id: "advocacia-santos",
    title: "Santos Advocacia",
    category: "Serviços Jurídicos",
    imageUrl: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80",
    tags: ["Landing Page", "Corporativo", "Advocacia"],
    features: ["Áreas de Atuação", "Botão de Consulta Rápida", "Formulário de Contato"],
    demoUrl: "https://pauloprogra.github.io/Advocacia-Santos/"
  }
];

export const STEPS: Step[] = [
  {
    number: 1,
    title: "Contato pelo WhatsApp",
    description: "Você clica em começar e nos conta sobre seu negócio. Sem formulários longos ou chatos.",
    badge: "15 min"
  },
  {
    number: 2,
    title: "Envio das Informações",
    description: "Nos envia suas fotos, textos e contatos. Se não tiver, nossa IA e nossa equipe ajudam a criar.",
    badge: "Passo Simples"
  },
  {
    number: 3,
    title: "Criação do Site",
    description: "Nossos designers criam seu site profissional personalizado focado em conversão de leads.",
    badge: "Até 7 Dias"
  },
  {
    number: 4,
    title: "Publicação Online",
    description: "Seu site é ativado em servidores super rápidos, pronto para começar a receber clientes do Google.",
    badge: "No Ar!"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Dr. Marcos Vinícius",
    company: "PetCare - Pet Shop",
    text: "Nosso pet shop dobrou os agendamentos de banho e tosa depois que colocamos o site no ar com a ByteVivid. O canal de agendamento integrado faz toda a diferença!",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=120&h=120&q=80"
  },
  {
    id: "test-2",
    name: "Carla Pinheiro",
    company: "Carla Doces Gourmet",
    text: "Eu pagava caro para divulgar no Instagram e faltava credibilidade. O site por assinatura da ByteVivid foi a melhor escolha: rápido, lindo e cabe no bolso.",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&h=120&q=80"
  },
  {
    id: "test-3",
    name: "Dr. Roberto Silva",
    company: "Silva & Associados",
    text: "Excelente alternativa às agências tradicionais que cobram R$ 5.000 por um site simples. Aqui, por R$ 100 por mês, tenho suporte, atualizações e o site voa baixo.",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80"
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    question: "Quanto custa o serviço?",
    answer: "O plano é único e custa apenas R$ 100/mês. É uma assinatura simples, como Netflix ou Spotify. Não cobramos taxas adicionais e todo o suporte e atualizações estão inclusos."
  },
  {
    id: "faq-2",
    question: "Existe alguma taxa de entrada ou adesão?",
    answer: "Não! Sem pegadinhas. Você não paga nenhuma taxa de configuração, desenvolvimento ou entrada. O valor inicial é apenas o da primeira mensalidade de R$ 100."
  },
  {
    id: "faq-3",
    question: "Quanto tempo leva para o meu site ficar pronto?",
    answer: "O prazo de entrega é de até 7 dias, contados a partir do momento em que recebemos as informações básicas do seu negócio (como logotipo, fotos e textos)."
  },
  {
    id: "faq-4",
    question: "Posso pedir alterações depois que o site estiver online?",
    answer: "Sim, com certeza! Atualizações básicas (alteração de fotos, mudança de número de telefone, atualização de endereço, novos serviços ou preços) estão inclusas na sua assinatura. Basta nos enviar pelo WhatsApp."
  },
  {
    id: "faq-5",
    question: "O site é responsivo (funciona no celular)?",
    answer: "Totalmente. Mais de 80% dos acessos de pequenos negócios vêm de smartphones. Seu site é otimizado especificamente para carregar rápido e ter excelente usabilidade em qualquer tela ou celular."
  },
  {
    id: "faq-6",
    question: "O domínio está incluso?",
    answer: "Nós configuramos tudo! Se você já tiver um domínio próprio comprado (ex: seusite.com.br), conectamos ele sem custos adicionais. Se não tiver, orientamos você sobre a compra de forma rápida e segura no Registro.br (custa cerca de R$ 40 por ano)."
  },
  {
    id: "faq-7",
    question: "Como funciona o suporte técnico?",
    answer: "Nosso suporte é direto pelo WhatsApp. Você foca no seu negócio e nós cuidamos da parte técnica. Se o site tiver qualquer instabilidade, nós resolvemos imediatamente, sem custos extras."
  }
];
