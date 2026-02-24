import React, { useState, useEffect } from 'react';
import { 
  Scale, 
  MessageCircle, 
  Menu, 
  X, 
  ShieldCheck, 
  ArrowRight, 
  TrendingUp, 
  Layout, 
  MapPin, 
  PenTool, 
  Cpu, 
  Check, 
  Instagram, 
  Linkedin, 
  Facebook, 
  Phone, 
  Mail, 
  ChevronDown,
  CheckCircle,
  Search,
  Users,
  BarChart3
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Counter = ({ target, duration = 2000 }: { target: number, duration?: number }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      setCount(Math.floor(target * percentage));

      if (percentage < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [target, duration]);

  return <span>{count}</span>;
};

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-slate-200 rounded-2xl overflow-hidden">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-5 text-left font-bold text-primary flex justify-between items-center hover:bg-slate-50 transition-all"
      >
        {question}
        <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-5 text-slate-600">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    setTimeout(() => {
      setFormStatus('success');
    }, 1500);
  };

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass py-2 shadow-lg border-b border-slate-200' : 'bg-transparent py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center text-white">
                <Scale className="w-6 h-6" />
              </div>
              <span className="text-2xl font-extrabold tracking-tighter text-primary">TPX<span className="text-accent">DIGITAL</span></span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#problema" className="text-sm font-medium hover:text-accent transition-colors">O Problema</a>
              <a href="#servicos" className="text-sm font-medium hover:text-accent transition-colors">Serviços</a>
              <a href="#resultados" className="text-sm font-medium hover:text-accent transition-colors">Resultados</a>
              <a href="#sobre" className="text-sm font-medium hover:text-accent transition-colors">O Especialista</a>
              <a href="https://wa.me/5563992839552" target="_blank" className="bg-success hover:bg-emerald-600 text-white px-6 py-2.5 rounded-full text-sm font-bold flex items-center gap-2 transition-all transform hover:scale-105 shadow-lg shadow-emerald-200">
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-primary focus:outline-none">
                {isMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden bg-white border-b border-slate-200"
            >
              <div className="px-4 pt-2 pb-6 space-y-1">
                <a href="#problema" onClick={() => setIsMenuOpen(false)} className="block px-3 py-4 text-base font-medium border-b border-slate-100">O Problema</a>
                <a href="#servicos" onClick={() => setIsMenuOpen(false)} className="block px-3 py-4 text-base font-medium border-b border-slate-100">Serviços</a>
                <a href="#resultados" onClick={() => setIsMenuOpen(false)} className="block px-3 py-4 text-base font-medium border-b border-slate-100">Resultados</a>
                <a href="#sobre" onClick={() => setIsMenuOpen(false)} className="block px-3 py-4 text-base font-medium border-b border-slate-100">O Especialista</a>
                <div className="pt-4">
                  <a href="https://wa.me/5563992839552" className="w-full bg-success text-white px-6 py-4 rounded-xl font-bold flex items-center justify-center gap-2">
                    <MessageCircle className="w-5 h-5" />
                    Falar no WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#1E40AF_1px,transparent_1px)] [background-size:40px_40px]"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-full text-accent text-xs font-bold uppercase tracking-widest mb-6">
              <ShieldCheck className="w-4 h-4" />
              100% em conformidade com o código da OAB
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-primary leading-tight mb-6">
              Transforme seu Escritório em uma <span className="text-accent">Máquina de Atração</span> de Clientes Qualificados
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed">
              A TPX Digital utiliza estratégias de performance ética para colocar advogados no topo das buscas e gerar demanda real, sem ferir as normas da OAB.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <a href="#contato" className="w-full sm:w-auto bg-accent hover:bg-blue-900 text-white px-8 py-5 rounded-xl text-lg font-bold transition-all transform hover:scale-105 shadow-xl shadow-blue-200 flex items-center justify-center gap-2">
                Solicitar Diagnóstico Gratuito
                <ArrowRight className="w-5 h-5" />
              </a>
              <a href="https://wa.me/5563992839552" className="w-full sm:w-auto bg-white border-2 border-slate-200 hover:border-success hover:text-success text-slate-700 px-8 py-5 rounded-xl text-lg font-bold transition-all flex items-center justify-center gap-2">
                <MessageCircle className="w-5 h-5" />
                Falar no WhatsApp
              </a>
            </div>

            <div className="flex flex-wrap justify-center items-center gap-8 opacity-70">
              <div className="flex items-center gap-2">
                <span className="text-3xl font-bold text-primary"><Counter target={120} /></span>
                <span className="text-sm font-medium text-slate-500 text-left leading-tight">Escritórios<br />Atendidos</span>
              </div>
              <div className="h-8 w-px bg-slate-200 hidden sm:block"></div>
              <div className="flex items-center gap-2">
                <span className="text-3xl font-bold text-primary"><Counter target={15} /></span>
                <span className="text-sm font-medium text-slate-500 text-left leading-tight">Milhões em<br />Honorários Gerados</span>
              </div>
              <div className="h-8 w-px bg-slate-200 hidden sm:block"></div>
              <div className="flex items-center gap-2">
                <span className="text-3xl font-bold text-primary"><Counter target={98} /></span>
                <span className="text-sm font-medium text-slate-500 text-left leading-tight">% de Satisfação<br />dos Clientes</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="problema" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-6 leading-tight">
                Por que a maioria dos advogados perde clientes todos os meses?
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Muitos escritórios ainda dependem exclusivamente de indicações ou "boca a boca". O problema é que o comportamento do cliente mudou: hoje, antes de contratar, ele pesquisa no Google.
              </p>
              <ul className="space-y-4">
                {[
                  "Site lento, antigo ou que não passa autoridade.",
                  "Investimento errado em anúncios que só trazem curiosos.",
                  "Medo de investir em marketing e ser punido pela OAB.",
                  "Falta de um processo comercial para converter o lead em contrato."
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="mt-1 bg-red-100 p-1 rounded-full text-red-600">
                      <X className="w-4 h-4" />
                    </div>
                    <span className="text-slate-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <img 
                src="https://picsum.photos/seed/lawyer/800/600" 
                alt="Advogado preocupado" 
                className="rounded-3xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 max-w-xs">
                <p className="text-slate-800 font-bold italic mb-2">"Se você não é encontrado quando o cliente precisa, você simplesmente não existe para ele."</p>
                <span className="text-accent text-sm font-bold">— João Filho Ferreira</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-primary mb-4">Nossas Soluções de Performance</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Estratégias validadas para cada etapa da jornada do seu cliente jurídico.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <TrendingUp className="w-7 h-7" />,
                title: "Gestão de Mídia Paga",
                desc: "Google Ads e Meta Ads focados em intenção de busca. Apareça para quem já está procurando pelo seu serviço jurídico agora.",
                features: ["Palavras-chave de alta conversão", "Negativação de termos inúteis", "Relatórios mensais detalhados"]
              },
              {
                icon: <Layout className="w-7 h-7" />,
                title: "Sites de Alta Conversão",
                desc: "Landing pages e sites institucionais ultra velozes, otimizados para converter visitantes em contatos no WhatsApp.",
                features: ["Design Premium e Exclusivo", "Otimizado para Mobile", "Foco em Autoridade (OAB)"]
              },
              {
                icon: <MapPin className="w-7 h-7" />,
                title: "Google Meu Negócio",
                desc: "Domine as buscas locais. Seja o primeiro escritório a aparecer no mapa quando alguém pesquisar na sua cidade.",
                features: ["Otimização de Perfil", "Gestão de Avaliações", "Postagens Estratégicas"]
              },
              {
                icon: <PenTool className="w-7 h-7" />,
                title: "Autoridade Digital",
                desc: "Criação de conteúdo informativo e estratégico para redes sociais, posicionando você como referência na sua área.",
                features: ["Planejamento Editorial", "Design de Posts", "Reels e Vídeos Curtos"]
              },
              {
                icon: <Cpu className="w-7 h-7" />,
                title: "CRM e Automação",
                desc: "Não perca nenhum lead. Implementamos sistemas que organizam seu atendimento e automatizam o primeiro contato.",
                features: ["Funil de Vendas Jurídico", "Automação de WhatsApp", "Treinamento de Secretária"]
              }
            ].map((service, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-slate-50 p-8 rounded-3xl border border-slate-100 hover:border-accent transition-all group"
              >
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-accent shadow-sm mb-6 group-hover:bg-accent group-hover:text-white transition-all">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-primary mb-4">{service.title}</h3>
                <p className="text-slate-600 mb-6">{service.desc}</p>
                <ul className="space-y-2 text-sm text-slate-500">
                  {service.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-success" />
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}

            {/* CTA Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="bg-accent p-8 rounded-3xl flex flex-col justify-center items-center text-center text-white"
            >
              <h3 className="text-2xl font-bold mb-4">Pronto para o próximo nível?</h3>
              <p className="mb-8 opacity-90">Vamos analisar seu cenário atual e traçar um plano de crescimento.</p>
              <a href="#contato" className="bg-white text-accent px-8 py-4 rounded-xl font-bold hover:bg-slate-100 transition-all">
                Quero meu Diagnóstico
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section id="resultados" className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-4">Resultados que Falam por Si</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Casos reais de escritórios que saíram da estagnação para o crescimento acelerado.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {[
              {
                area: "Direito Previdenciário",
                result: "+45 Leads/Mês",
                desc: "Escritório em Palmas/TO que dependia de rádio e TV. Com Google Ads, reduziu o custo por cliente em 70%.",
                name: "Dr. Ricardo M.",
                role: "Advogado Titular",
                img: "https://i.pravatar.cc/150?u=1"
              },
              {
                area: "Direito de Família",
                result: "ROI de 12x",
                desc: "Estratégia focada em Divórcio e Inventário. O escritório recuperou o investimento no primeiro mês de campanha.",
                name: "Dra. Fernanda S.",
                role: "Sócia Majoritária",
                img: "https://i.pravatar.cc/150?u=2"
              },
              {
                area: "Direito Trabalhista",
                result: "Domínio Local",
                desc: "Otimização de Google Maps que colocou o escritório em 1º lugar na região metropolitana em 45 dias.",
                name: "Dr. Carlos A.",
                role: "Especialista",
                img: "https://i.pravatar.cc/150?u=3"
              }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-slate-800 p-8 rounded-3xl border border-slate-700"
              >
                <div className="text-success font-bold mb-2">{item.area}</div>
                <h4 className="text-2xl font-bold mb-4">{item.result}</h4>
                <p className="text-slate-400 mb-6 text-sm">{item.desc}</p>
                <div className="pt-6 border-t border-slate-700 flex items-center gap-4">
                  <img src={item.img} alt={item.name} className="w-12 h-12 rounded-full border-2 border-accent" />
                  <div>
                    <p className="font-bold text-sm">{item.name}</p>
                    <p className="text-xs text-slate-500">{item.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-accent rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8"
          >
            <div className="flex-1">
              <h3 className="text-3xl font-bold mb-4">"A TPX Digital não é apenas uma agência, é o nosso braço direito comercial."</h3>
              <p className="text-blue-100 italic">"Antes tínhamos medo de anunciar. O João nos mostrou como fazer isso com elegância, autoridade e dentro das regras. Hoje nosso faturamento é outro."</p>
            </div>
            <div className="flex-shrink-0 text-center">
              <img src="https://i.pravatar.cc/150?u=4" alt="Advogado Satisfeito" className="w-24 h-24 rounded-full border-4 border-white/20 mx-auto mb-4" />
              <p className="font-bold">Dr. Marcos Vinícius</p>
              <p className="text-sm text-blue-200">Advocacia Empresarial</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Founder Section */}
      <section id="sobre" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              <div className="relative">
                <div className="absolute -top-4 -left-4 w-full h-full border-2 border-accent rounded-3xl"></div>
                <img 
                  src="https://picsum.photos/seed/founder/600/700" 
                  alt="João Filho Ferreira" 
                  className="relative rounded-3xl shadow-2xl z-10" 
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              <span className="text-accent font-bold uppercase tracking-widest text-sm mb-4 block">O Estrategista</span>
              <h2 className="text-4xl font-extrabold text-primary mb-6">João Filho Ferreira</h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Fundador da TPX Digital e especialista em performance para o setor jurídico. Com sede em Palmas/TO, João já ajudou mais de 120 escritórios em todo o Brasil a escalarem seus resultados através do digital.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Sua metodologia une tecnologia de ponta com um profundo respeito às normas éticas da OAB, provando que é possível ser agressivo nos resultados sem perder a sobriedade que a advocacia exige.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <p className="text-accent font-extrabold text-2xl mb-1">+5 anos</p>
                  <p className="text-xs text-slate-500 font-bold uppercase">Experiência</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <p className="text-accent font-extrabold text-2xl mb-1">+120</p>
                  <p className="text-xs text-slate-500 font-bold uppercase">Escritórios</p>
                </div>
              </div>
              <a href="https://wa.me/5563992839552" className="inline-flex items-center gap-2 text-accent font-bold hover:gap-4 transition-all">
                Conhecer mais no Instagram
                <Instagram className="w-5 h-5" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-primary mb-4">Por que escolher a TPX Digital?</h2>
            <p className="text-slate-600">Não somos uma agência de "posts bonitinhos". Somos uma agência de negócios.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Search className="w-8 h-8" />, title: "Topo do Google", desc: "Apareça para quem já está pronto para contratar." },
              { icon: <Users className="w-8 h-8" />, title: "Leads Qualificados", desc: "Filtramos curiosos para você focar em quem paga honorários." },
              { icon: <ShieldCheck className="w-8 h-8" />, title: "Segurança Ética", desc: "Respeito total ao Código de Ética e Disciplina da OAB." },
              { icon: <BarChart3 className="w-8 h-8" />, title: "Foco em ROI", desc: "Marketing é investimento. Nosso foco é o seu retorno." }
            ].map((benefit, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-accent mx-auto mb-6 shadow-sm">
                  {benefit.icon}
                </div>
                <h3 className="font-bold text-lg mb-2">{benefit.title}</h3>
                <p className="text-sm text-slate-500">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-primary mb-4">Dúvidas Frequentes</h2>
            <p className="text-slate-600">As principais perguntas que recebemos de advogados.</p>
          </div>

          <div className="space-y-4">
            <FAQItem 
              question="O marketing jurídico é permitido pela OAB?" 
              answer="Sim! O Provimento 205/2021 da OAB permite o marketing jurídico, desde que seja informativo, não mercantilista e não prometa resultados. Nossas estratégias são 100% baseadas nessas diretrizes." 
            />
            <FAQItem 
              question="Em quanto tempo vejo os primeiros resultados?" 
              answer="Com Google Ads, é comum receber os primeiros contatos já na primeira semana. Estratégias de SEO e autoridade costumam levar de 3 a 6 meses para maturação completa." 
            />
            <FAQItem 
              question="Preciso investir muito em anúncios?" 
              answer="O investimento depende da sua área e região. Recomendamos começar com um valor confortável e escalar conforme o retorno for acontecendo. No diagnóstico, sugerimos o valor ideal para o seu caso." 
            />
            <FAQItem 
              question="Vocês atendem qualquer área do direito?" 
              answer="Atendemos as principais áreas: Previdenciário, Trabalhista, Família, Cível, Criminal e Empresarial. Cada área exige uma abordagem específica que dominamos." 
            />
            <FAQItem 
              question="Vou ter acesso aos relatórios?" 
              answer="Total transparência. Você recebe relatórios mensais e tem reuniões de alinhamento para entender exatamente onde seu dinheiro está sendo aplicado e qual o retorno." 
            />
            <FAQItem 
              question="Como funciona o diagnóstico gratuito?" 
              answer="É uma reunião de 20 minutos onde analisamos sua presença digital atual, seus concorrentes e mostramos o caminho para você alcançar seus objetivos de faturamento." 
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row"
          >
            <div className="lg:w-1/2 bg-primary p-12 lg:p-20 text-white">
              <h2 className="text-4xl font-extrabold mb-8 leading-tight">Solicite seu Diagnóstico Gratuito</h2>
              <p className="text-blue-100 text-lg mb-12">Preencha o formulário e nossa equipe entrará em contato em até 24 horas para agendar sua consultoria estratégica.</p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs text-blue-300 font-bold uppercase">WhatsApp</p>
                    <p className="font-bold">(63) 99283-9552</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs text-blue-300 font-bold uppercase">E-mail</p>
                    <p className="font-bold">contato@tpxdigital.com.br</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs text-blue-300 font-bold uppercase">Endereço</p>
                    <p className="font-bold">Palmas, Tocantins - Brasil</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2 p-12 lg:p-20">
              {formStatus !== 'success' ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Nome Completo</label>
                    <input type="text" required className="w-full px-4 py-4 rounded-xl border border-slate-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all" placeholder="Ex: Dr. João Silva" />
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">WhatsApp</label>
                      <input type="tel" required className="w-full px-4 py-4 rounded-xl border border-slate-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all" placeholder="(00) 00000-0000" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">E-mail</label>
                      <input type="email" required className="w-full px-4 py-4 rounded-xl border border-slate-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all" placeholder="seu@email.com" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Área do Direito</label>
                    <select required className="w-full px-4 py-4 rounded-xl border border-slate-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all appearance-none">
                      <option value="">Selecione sua área principal</option>
                      <option>Direito Previdenciário</option>
                      <option>Direito Trabalhista</option>
                      <option>Direito de Família</option>
                      <option>Direito Criminal</option>
                      <option>Direito Empresarial</option>
                      <option>Outros</option>
                    </select>
                  </div>
                  <button 
                    type="submit" 
                    disabled={formStatus === 'submitting'}
                    className="w-full bg-accent hover:bg-blue-900 text-white py-5 rounded-xl text-lg font-bold transition-all transform hover:scale-[1.02] shadow-xl shadow-blue-200 disabled:opacity-70"
                  >
                    {formStatus === 'submitting' ? 'Enviando...' : 'Enviar e Solicitar Diagnóstico'}
                  </button>
                  <p className="text-center text-xs text-slate-400">Seus dados estão seguros conosco. Garantia de privacidade total.</p>
                </form>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10"
                >
                  <div className="w-20 h-20 bg-success/10 text-success rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-12 h-12" />
                  </div>
                  <h3 className="text-2xl font-bold text-primary mb-2">Solicitação Enviada!</h3>
                  <p className="text-slate-600">Obrigado, Dr(a). Nossa equipe entrará em contato em breve.</p>
                  <button 
                    onClick={() => setFormStatus('idle')}
                    className="mt-8 text-accent font-bold hover:underline"
                  >
                    Enviar outra solicitação
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 lg:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-accent rounded flex items-center justify-center text-white">
                  <Scale className="w-5 h-5" />
                </div>
                <span className="text-xl font-extrabold tracking-tighter">TPX<span className="text-accent">DIGITAL</span></span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Especialistas em transformar escritórios de advocacia em referências digitais através de performance ética e estratégica.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-accent transition-all"><Instagram className="w-5 h-5" /></a>
                <a href="#" className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-accent transition-all"><Linkedin className="w-5 h-5" /></a>
                <a href="#" className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-accent transition-all"><Facebook className="w-5 h-5" /></a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-6">Links Rápidos</h4>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li><a href="#servicos" className="hover:text-white transition-all">Nossos Serviços</a></li>
                <li><a href="#resultados" className="hover:text-white transition-all">Cases de Sucesso</a></li>
                <li><a href="#sobre" className="hover:text-white transition-all">Sobre o João Filho</a></li>
                <li><a href="#contato" className="hover:text-white transition-all">Diagnóstico Gratuito</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6">Legal</h4>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white transition-all">Política de Privacidade</a></li>
                <li><a href="#" className="hover:text-white transition-all">Termos de Uso</a></li>
                <li><a href="#" className="hover:text-white transition-all">Ética OAB</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6">Atendimento</h4>
              <p className="text-slate-400 text-sm mb-4">Segunda a Sexta: 08h às 18h</p>
              <a href="https://wa.me/5563992839552" className="text-success font-bold flex items-center gap-2 hover:gap-3 transition-all">
                <MessageCircle className="w-5 h-5" />
                (63) 99283-9552
              </a>
            </div>
          </div>
          
          <div className="pt-10 border-t border-white/10 text-center text-slate-500 text-xs">
            <p className="mb-2">© 2024 TPX Digital - Todos os direitos reservados. CNPJ: 00.000.000/0001-00</p>
            <p className="font-bold text-slate-400">Chegue primeiro. Seja lembrado. Seja escolhido.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a 
        href="https://wa.me/5563992839552" 
        target="_blank" 
        className="fixed bottom-8 right-8 z-50 bg-success text-white w-16 h-16 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all animate-bounce"
      >
        <MessageCircle className="w-8 h-8" />
      </a>
    </div>
  );
}
