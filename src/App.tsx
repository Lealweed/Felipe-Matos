/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { MessageCircle, CheckCircle2, Star, Shield, MapPin, Instagram, ChevronRight } from 'lucide-react';

function ImplantAssembly() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Vertical assembly animations mapping to the 4 scroll sections
  const abutmentY = useTransform(scrollYProgress, [0, 0.1, 0.35], [-100, -100, 45]);
  const screwY = useTransform(scrollYProgress, [0, 0.35, 0.65], [-200, -200, 65]);
  const crownY = useTransform(scrollYProgress, [0, 0.65, 0.95], [-350, -350, 120]);
  const crownRotate = useTransform(scrollYProgress, [0.65, 0.95], [-15, 0]);
  const assemblyScale = useTransform(scrollYProgress, [0.8, 1], [1, 1.15]);
  const glowOpacity = useTransform(scrollYProgress, [0.9, 1], [0, 1]);

  return (
    <section ref={containerRef} className="relative bg-[#050b14] text-white">
      {/* Sticky Visualizer */}
      <div className="sticky top-0 h-screen w-full flex flex-col md:flex-row overflow-hidden">
        {/* Left side: Empty space for text to scroll over (on desktop) */}
        <div className="hidden md:block md:w-1/2 h-full"></div>

        {/* Right side: The Implant Assembly */}
        <div className="w-full md:w-1/2 h-full flex items-center justify-center relative">
           {/* Studio Lighting Background */}
           <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-gold/15 via-[#050b14] to-[#050b14]"></div>

           {/* Parts Container */}
           <motion.div style={{ scale: assemblyScale }} className="relative w-[120px] h-[400px] flex flex-col items-center justify-center z-10">
              
              {/* Glow Effect on Completion */}
              <motion.div style={{ opacity: glowOpacity }} className="absolute top-[120px] w-[120px] h-[120px] bg-brand-gold/50 blur-[40px] rounded-full z-0"></motion.div>

              {/* Crown (Porcelain) */}
              <motion.div style={{ y: crownY, rotate: crownRotate }} className="absolute z-40 drop-shadow-2xl">
                <svg width="100" height="100" viewBox="0 0 100 100">
                  <defs>
                    <linearGradient id="crownGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="30%" stopColor="#fdfbf7" />
                      <stop offset="70%" stopColor="#e2dfd8" />
                      <stop offset="100%" stopColor="#b5b2ab" />
                    </linearGradient>
                    <linearGradient id="crownHighlight" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#ffffff" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {/* Main Body */}
                  <path d="M25,20 C10,20 10,50 30,80 C40,95 60,95 70,80 C90,50 90,20 75,20 C65,20 60,30 50,30 C40,30 35,20 25,20 Z" fill="url(#crownGrad)" />
                  {/* Inner Highlight for 3D effect */}
                  <path d="M28,23 C15,23 15,48 32,75 C40,88 58,88 68,75 C85,48 85,23 72,23 C63,23 59,32 50,32 C41,32 37,23 28,23 Z" fill="url(#crownHighlight)" opacity="0.5" />
                  {/* Anatomical grooves */}
                  <path d="M40,25 C40,35 45,45 50,45 C55,45 60,35 60,25" stroke="#ffffff" strokeWidth="3" fill="none" opacity="0.6" style={{ filter: 'blur(1px)' }} />
                </svg>
              </motion.div>

              {/* Screw (Silver/Chrome) */}
              <motion.div style={{ y: screwY }} className="absolute z-20 top-[100px] drop-shadow-xl">
                <svg width="30" height="60" viewBox="0 0 30 60">
                  <defs>
                    <linearGradient id="silverGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#475569" />
                      <stop offset="25%" stopColor="#f8fafc" />
                      <stop offset="50%" stopColor="#94a3b8" />
                      <stop offset="80%" stopColor="#e2e8f0" />
                      <stop offset="100%" stopColor="#334155" />
                    </linearGradient>
                  </defs>
                  <rect x="0" y="0" width="30" height="10" rx="2" fill="url(#silverGrad)" />
                  <rect x="5" y="10" width="20" height="40" fill="url(#silverGrad)" />
                  {[...Array(8)].map((_, i) => (
                    <path key={i} d={`M5,${15 + i*5} L25,${18 + i*5}`} stroke="#1e293b" strokeWidth="1.5" opacity="0.6" />
                  ))}
                  {/* Hex socket hole */}
                  <polygon points="10,2 20,2 25,5 20,8 10,8 5,5" fill="#0f172a" opacity="0.8" />
                </svg>
              </motion.div>

              {/* Abutment (Anodized Gold) */}
              <motion.div style={{ y: abutmentY }} className="absolute z-30 top-[120px] drop-shadow-2xl">
                <svg width="60" height="80" viewBox="0 0 60 80">
                  <defs>
                    <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#785300" />
                      <stop offset="20%" stopColor="#fde08b" />
                      <stop offset="45%" stopColor="#fff3c7" />
                      <stop offset="75%" stopColor="#dfb13b" />
                      <stop offset="100%" stopColor="#5c3f00" />
                    </linearGradient>
                  </defs>
                  <path d="M15,0 L45,0 L50,30 L10,30 Z" fill="url(#goldGrad)" />
                  <path d="M10,30 L50,30 L45,50 L15,50 Z" fill="url(#goldGrad)" />
                  <path d="M20,50 L40,50 L35,80 L25,80 Z" fill="url(#goldGrad)" />
                  {/* Vertical highlights for metallic cylinder effect */}
                  <rect x="20" y="0" width="5" height="30" fill="#ffffff" opacity="0.4" />
                  <rect x="18" y="30" width="4" height="20" fill="#ffffff" opacity="0.4" />
                </svg>
              </motion.div>

              {/* Implant (Titanium) */}
              <motion.div className="absolute z-10 top-[180px] drop-shadow-2xl">
                <svg width="70" height="150" viewBox="0 0 70 150">
                  <defs>
                    <linearGradient id="tiGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#0f172a" />
                      <stop offset="25%" stopColor="#94a3b8" />
                      <stop offset="50%" stopColor="#f1f5f9" />
                      <stop offset="75%" stopColor="#64748b" />
                      <stop offset="100%" stopColor="#020617" />
                    </linearGradient>
                  </defs>
                  {/* Collar */}
                  <rect x="10" y="0" width="50" height="15" fill="url(#tiGrad)" />
                  {/* Body */}
                  <path d="M10,15 L60,15 L50,130 C45,145 25,145 20,130 Z" fill="url(#tiGrad)" />
                  {/* Threads */}
                  {[...Array(12)].map((_, i) => (
                    <g key={i}>
                      <path d={`M10,${25 + i*9} L60,${30 + i*9}`} stroke="#020617" strokeWidth="4" fill="none" opacity="0.7" />
                      <path d={`M10,${25 + i*9} L60,${30 + i*9}`} stroke="#ffffff" strokeWidth="1.5" fill="none" opacity="0.5" transform="translate(0, -1.5)" />
                    </g>
                  ))}
                  {/* Inner connection hole */}
                  <ellipse cx="35" cy="0" rx="15" ry="5" fill="#020617" />
                </svg>
              </motion.div>
           </motion.div>
        </div>
      </div>

      {/* Scrolling Text Content */}
      <div className="relative z-20 w-full md:w-1/2 -mt-[100vh]">
        <div className="h-screen flex items-center px-6 md:px-24">
          <div className="bg-[#050b14]/60 backdrop-blur-xl p-8 rounded-2xl border border-white/10 shadow-2xl max-w-md">
            <h3 className="text-brand-gold font-serif text-3xl md:text-4xl mb-4">1. O Alicerce</h3>
            <p className="text-gray-300 text-lg font-light leading-relaxed">O implante de titânio atua como a raiz artificial, integrando-se perfeitamente ao osso com máxima estabilidade e biocompatibilidade.</p>
          </div>
        </div>
        <div className="h-screen flex items-center px-6 md:px-24">
          <div className="bg-[#050b14]/60 backdrop-blur-xl p-8 rounded-2xl border border-white/10 shadow-2xl max-w-md">
            <h3 className="text-brand-gold font-serif text-3xl md:text-4xl mb-4">2. A Conexão</h3>
            <p className="text-gray-300 text-lg font-light leading-relaxed">O pilar protético (abutment) em liga de ouro ou titânio é a peça de precisão que conecta o implante à coroa, garantindo vedação antibacteriana perfeita.</p>
          </div>
        </div>
        <div className="h-screen flex items-center px-6 md:px-24">
          <div className="bg-[#050b14]/60 backdrop-blur-xl p-8 rounded-2xl border border-white/10 shadow-2xl max-w-md">
            <h3 className="text-brand-gold font-serif text-3xl md:text-4xl mb-4">3. A Fixação</h3>
            <p className="text-gray-300 text-lg font-light leading-relaxed">Um micro-parafuso de alta resistência trava todo o sistema, impedindo qualquer movimentação e garantindo segurança absoluta na mastigação.</p>
          </div>
        </div>
        <div className="h-screen flex items-center px-6 md:px-24">
          <div className="bg-[#050b14]/60 backdrop-blur-xl p-8 rounded-2xl border border-white/10 shadow-2xl max-w-md">
            <h3 className="text-brand-gold font-serif text-3xl md:text-4xl mb-4">4. A Perfeição</h3>
            <p className="text-gray-300 text-lg font-light leading-relaxed">A coroa em porcelana pura, desenhada digitalmente em 3D, devolve a estética, a cor e a função idênticas a um dente natural saudável.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const whatsappNumber = "5594981531862"; // Real number
  const whatsappMessage = encodeURIComponent("Olá! Gostaria de agendar uma avaliação no Instituto Felipe Matos.");
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-brand-gold/30">
      {/* Header */}
      <header className="w-full py-6 px-6 md:px-12 lg:px-24 flex justify-between items-center absolute top-0 z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-navy rounded-sm flex items-center justify-center">
            <span className="text-brand-bg font-serif font-bold text-xl leading-none">F</span>
          </div>
          <span className="font-serif font-semibold text-xl tracking-wide text-brand-navy">
            Instituto Felipe Matos
          </span>
        </div>
        <div className="hidden md:block">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-brand-navy hover:text-brand-gold transition-colors duration-300 uppercase tracking-widest"
          >
            Agendar Avaliação
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 px-6 md:px-12 lg:px-24 flex flex-col lg:flex-row items-center gap-16 overflow-hidden">
        <div className="w-full lg:w-1/2 z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-gold/30 bg-brand-gold/5 mb-8">
              <Star className="w-4 h-4 text-brand-gold" fill="currentColor" />
              <span className="text-xs font-medium tracking-widest uppercase text-brand-gold">Odontologia de Excelência</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-medium text-brand-navy leading-[1.1] mb-6">
              Sua nova história começa com um <span className="italic text-brand-gold">sorriso perfeito.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-brand-text-light font-light leading-relaxed mb-10 max-w-xl">
              No Instituto Felipe Matos, unimos tecnologia 3D e excelência para transformar sua reabilitação oral em uma experiência única e indolor.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-brand-navy text-white px-8 py-4 rounded-sm hover:bg-brand-navy/90 transition-all duration-300 group"
              >
                <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span className="font-medium tracking-wide">Agendar Minha Avaliação</span>
              </a>
            </div>
          </motion.div>
        </div>

        <div className="w-full lg:w-1/2 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute inset-0 bg-brand-gold/10 translate-x-4 translate-y-4 rounded-sm -z-10"></div>
            <img
              src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1600&auto=format&fit=crop"
              alt="Paciente sorrindo com confiança"
              className="w-full h-[500px] md:h-[600px] object-cover rounded-sm shadow-2xl"
              referrerPolicy="no-referrer"
            />
            
            {/* Floating Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="absolute -bottom-6 -left-6 md:-left-12 bg-white p-6 rounded-sm shadow-xl max-w-[240px]"
            >
              <div className="flex items-center gap-4 mb-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Paciente" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-brand-gold" fill="currentColor" />
                  <span className="font-bold text-sm">5.0</span>
                </div>
              </div>
              <p className="text-xs text-brand-text-light font-medium">Mais de 1.000 sorrisos transformados com sucesso.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <ImplantAssembly />

      {/* Specialties Section */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-brand-navy mb-4">Nossas Especialidades</h2>
            <div className="w-16 h-px bg-brand-gold mx-auto mb-6"></div>
            <p className="text-brand-text-light max-w-2xl mx-auto font-light">
              Tratamentos de alto padrão focados em devolver sua autoestima, função mastigatória e a beleza do seu sorriso com previsibilidade.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Implantes Dentários",
                subtitle: "Carga Imediata",
                desc: "Recupere seu sorriso em tempo recorde. Utilizamos implantes suíços de alta tecnologia para resultados seguros, duradouros e estéticos.",
                img: "https://images.unsplash.com/photo-1598256989800-fea5f6c810fd?q=80&w=800&auto=format&fit=crop"
              },
              {
                title: "Protocolo Fixo",
                subtitle: "Reabilitação Total",
                desc: "A solução definitiva para quem perdeu todos os dentes. Dentes fixos sobre implantes que devolvem 100% da sua força mastigatória.",
                img: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop"
              },
              {
                title: "Estética Dental",
                subtitle: "Lentes de Contato",
                desc: "Facetas ultrafinas de porcelana desenhadas digitalmente para corrigir cor, formato e alinhamento, criando um sorriso harmonioso.",
                img: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?q=80&w=800&auto=format&fit=crop"
              }
            ].map((spec, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-sm mb-6 aspect-[4/3]">
                  <div className="absolute inset-0 bg-brand-navy/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                  <img 
                    src={spec.img} 
                    alt={spec.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="text-xl font-serif font-medium text-brand-navy mb-1">{spec.title}</h3>
                <p className="text-sm font-medium text-brand-gold uppercase tracking-wider mb-3">{spec.subtitle}</p>
                <p className="text-brand-text-light font-light text-sm leading-relaxed mb-4">
                  {spec.desc}
                </p>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-sm font-medium text-brand-navy group-hover:text-brand-gold transition-colors">
                  Saiba mais <ChevronRight className="w-4 h-4 ml-1" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-brand-navy text-white relative overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#c5a059 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="w-full lg:w-1/2">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif mb-6 leading-tight">
                A arte de cuidar com <span className="italic text-brand-gold">precisão suíça.</span>
              </h2>
              <p className="text-gray-300 font-light text-lg mb-10 max-w-lg">
                Nossa filosofia é baseada em três pilares fundamentais que garantem o sucesso e a longevidade do seu tratamento.
              </p>
              
              <div className="space-y-8">
                {[
                  {
                    icon: <CheckCircle2 className="w-6 h-6 text-brand-gold" />,
                    title: "Tecnologia Digital 3D",
                    desc: "Planejamento virtual de ponta a ponta. Cirurgias guiadas sem cortes com bisturi, proporcionando um pós-operatório infinitamente mais confortável."
                  },
                  {
                    icon: <Shield className="w-6 h-6 text-brand-gold" />,
                    title: "Especialistas de Referência",
                    desc: "Corpo clínico altamente qualificado, focado exclusivamente em reabilitações complexas e estética dental de alto nível."
                  },
                  {
                    icon: <Star className="w-6 h-6 text-brand-gold" />,
                    title: "Atendimento Humanizado",
                    desc: "Ambiente acolhedor desenhado para reduzir a ansiedade. Cada paciente é único, e seu plano de tratamento é totalmente personalizado."
                  }
                ].map((item, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.15 }}
                    className="flex gap-4"
                  >
                    <div className="mt-1 flex-shrink-0">{item.icon}</div>
                    <div>
                      <h4 className="text-lg font-medium mb-2">{item.title}</h4>
                      <p className="text-gray-400 font-light text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            
            <div className="w-full lg:w-1/2">
              <div className="relative p-2 bg-white/5 backdrop-blur-sm rounded-sm border border-white/10">
                <img 
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1000&auto=format&fit=crop" 
                  alt="Clínica moderna" 
                  className="w-full h-[400px] md:h-[600px] object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 text-center bg-brand-bg">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-serif text-brand-navy mb-6">Pronto para transformar sua vida?</h2>
          <p className="text-brand-text-light font-light mb-10 text-lg">
            Dê o primeiro passo para conquistar o sorriso que você sempre sonhou. Nossa equipe está pronta para receber você.
          </p>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-brand-gold text-white px-10 py-5 rounded-sm hover:bg-brand-gold-hover transition-all duration-300 shadow-lg shadow-brand-gold/20"
          >
            <MessageCircle className="w-5 h-5" />
            <span className="font-medium tracking-wide uppercase text-sm">Falar com um Especialista</span>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white pt-16 pb-8 px-6 md:px-12 lg:px-24 border-t border-gray-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-brand-navy rounded-sm flex items-center justify-center">
                <span className="text-brand-bg font-serif font-bold text-xl leading-none">F</span>
              </div>
              <span className="font-serif font-semibold text-xl tracking-wide text-brand-navy">
                Instituto Felipe Matos
              </span>
            </div>
            <p className="text-brand-text-light font-light text-sm max-w-sm mb-6">
              Referência em Implantes Dentários e Reabilitação Oral. Devolvendo sorrisos com excelência, tecnologia e humanização.
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/institutofelipematos/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-brand-bg flex items-center justify-center text-brand-navy hover:bg-brand-navy hover:text-white transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-serif font-medium text-brand-navy mb-6 uppercase tracking-wider text-sm">Links Rápidos</h4>
            <ul className="space-y-3">
              {['Início', 'Especialidades', 'Sobre o Instituto', 'Contato'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-brand-text-light hover:text-brand-gold transition-colors text-sm font-light">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-serif font-medium text-brand-navy mb-6 uppercase tracking-wider text-sm">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                <span className="text-brand-text-light text-sm font-light">
                  Rua F n°196<br />
                  Parauapebas - PA, 68515-000
                </span>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="w-5 h-5 text-brand-gold shrink-0" />
                <span className="text-brand-text-light text-sm font-light">
                  (94) 98153-1862
                </span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-400 font-light">
            &copy; {new Date().getFullYear()} Instituto Felipe Matos. Todos os direitos reservados.
          </p>
          <p className="text-xs text-gray-400 font-light">
            Responsável Técnico: Dr. Felipe Matos - CRO/SP 12345
          </p>
        </div>
      </footer>
    </div>
  );
}
