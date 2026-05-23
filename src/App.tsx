/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { MessageCircle, CheckCircle2, Star, Shield, MapPin, Instagram, ChevronRight, Play } from 'lucide-react';
import { supabase } from './lib/supabase';
import type { MediaItem } from './lib/supabase';
import AdminPage from './components/AdminPage';
import BrandLogo from './components/BrandLogo';


export default function App() {
  const isAdmin = window.location.pathname.startsWith('/admin');
  const [heroMedia, setHeroMedia] = useState<MediaItem | null>(null);
  const [galleryMedia, setGalleryMedia] = useState<MediaItem[]>([]);
  const [specialtiesMedia, setSpecialtiesMedia] = useState<MediaItem[]>([]);

  useEffect(() => {
    if (isAdmin) return;
    supabase
      .from('media')
      .select('*')
      .eq('active', true)
      .order('display_order')
      .then(({ data }) => {
        if (!data) return;
        setHeroMedia(data.find((m: MediaItem) => m.section === 'hero') ?? null);
        setGalleryMedia(data.filter((m: MediaItem) => m.section === 'gallery'));
        setSpecialtiesMedia(data.filter((m: MediaItem) => m.section === 'specialties'));
      });
  }, [isAdmin]);

  if (isAdmin) return <AdminPage />;

  const whatsappNumber = "5594981531862"; // Real number
  const whatsappMessage = encodeURIComponent("Olá! Gostaria de agendar uma avaliação no Instituto Felipe Matos.");
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-brand-gold/30">
      {/* Header */}
      <header className="w-full py-6 px-6 md:px-12 lg:px-24 flex justify-between items-center absolute top-0 z-10">
        <BrandLogo size="sm" tone="navy" />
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
            {heroMedia?.type === 'video' ? (
              <video
                src={heroMedia.url}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-[500px] md:h-[600px] object-cover rounded-sm shadow-2xl"
              />
            ) : heroMedia?.type === 'image' ? (
              <img
                src={heroMedia.url}
                alt={heroMedia.title}
                className="w-full h-[500px] md:h-[600px] object-cover rounded-sm shadow-2xl"
              />
            ) : (
              <video
                src="/hero.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-[500px] md:h-[600px] object-cover rounded-sm shadow-2xl"
              />
            )}
            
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
                img: "https://images.pexels.com/photos/3845767/pexels-photo-3845767.jpeg?auto=compress&cs=tinysrgb&w=800"
              },
              {
                title: "Protocolo Fixo",
                subtitle: "Reabilitação Total",
                desc: "A solução definitiva para quem perdeu todos os dentes. Dentes fixos sobre implantes que devolvem 100% da sua força mastigatória.",
                img: "https://images.pexels.com/photos/3779709/pexels-photo-3779709.jpeg?auto=compress&cs=tinysrgb&w=800"
              },
              {
                title: "Estética Dental",
                subtitle: "Lentes de Contato",
                desc: "Facetas ultrafinas de porcelana desenhadas digitalmente para corrigir cor, formato e alinhamento, criando um sorriso harmonioso.",
                img: "https://images.pexels.com/photos/3881449/pexels-photo-3881449.jpeg?auto=compress&cs=tinysrgb&w=800"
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
                    src={specialtiesMedia.find(m => m.specialty_index === idx)?.url ?? spec.img} 
                    alt={spec.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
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
                  className="w-full h-[400px] md:h-[600px] object-cover rounded-sm transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      {galleryMedia.length > 0 && (
        <section className="py-24 px-6 md:px-12 lg:px-24 bg-[#020814]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-white mb-4">Galeria de Resultados</h2>
              <div className="w-16 h-px bg-brand-gold mx-auto mb-6"></div>
              <p className="text-gray-400 max-w-2xl mx-auto font-light">
                Veja a transformação real de nossos pacientes com implantes e reabilitação oral.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryMedia.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="relative aspect-[4/3] rounded-xl overflow-hidden group cursor-pointer"
                >
                  {item.type === 'image' ? (
                    <img
                      src={item.url}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  ) : (
                    <video
                      src={item.url}
                      className="w-full h-full object-cover"
                      muted
                      loop
                      onMouseEnter={e => (e.target as HTMLVideoElement).play()}
                      onMouseLeave={e => {
                        const v = e.target as HTMLVideoElement;
                        v.pause();
                        v.currentTime = 0;
                      }}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <p className="text-white text-sm font-medium">{item.title}</p>
                  </div>
                  {item.type === 'video' && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Play className="w-5 h-5 text-white ml-0.5" fill="currentColor" />
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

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
            <BrandLogo size="sm" tone="navy" className="mb-6" />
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
