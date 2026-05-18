/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  Phone, 
  MessageCircle, 
  CheckCircle, 
  Clock, 
  ShieldCheck, 
  ThermometerSnowflake, 
  Wind, 
  Wrench, 
  Activity, 
  Star,
  MapPin,
  Menu,
  X,
  ChevronRight,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- CONFIGURAÇÕES DO NEGÓCIO ---
const PHONE_NUMBER = "5511999999999"; // Substitua pelo número real
const BUSINESS_NAME = "FF Climatização";
const EMAIL = "contato@ffclimatizacao.com.br";
const ADDRESS = "São Paulo, SP";

// --- COMPONENTE DE DADOS ESTRUTURADOS (SEO) ---
const SchemaMarkup = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    "name": BUSINESS_NAME,
    "image": "https://images.unsplash.com/photo-1599933333333-333333333333", // URL placeholder
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "São Paulo",
      "addressRegion": "SP",
      "addressCountry": "BR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -23.5505,
      "longitude": -46.6333
    },
    "url": window.location.href,
    "telephone": "+5511999999999",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "08:00",
        "closes": "18:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Saturday",
        "opens": "08:00",
        "closes": "12:00"
      }
    ],
    "priceRange": "$$"
  };

  return (
    <script type="application/ld+json">
      {JSON.stringify(schema)}
    </script>
  );
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isOpenNow, setIsOpenNow] = useState(false);

  // Lógica de Status Aberto/Fechado
  useEffect(() => {
    const checkStatus = () => {
      const now = new Date();
      const day = now.getDay(); // 0 = Domingo, 1=Seg...
      const hour = now.getHours();
      const minutes = now.getMinutes();
      const currentTime = hour + minutes / 60;

      let isOpen = false;
      if (day >= 1 && day <= 5) { // Seg-Sex
        if (currentTime >= 8 && currentTime < 18) isOpen = true;
      } else if (day === 6) { // Sábado
        if (currentTime >= 8 && currentTime < 12) isOpen = true;
      }
      setIsOpenNow(isOpen);
    };

    checkStatus();
    const interval = setInterval(checkStatus, 60000); // Atualiza a cada minuto
    return () => clearInterval(interval);
  }, []);

  const getWhatsAppLink = (message: string) => {
    const encodedMsg = encodeURIComponent(message);
    return `https://wa.me/${PHONE_NUMBER}?text=${encodedMsg}`;
  };

  return (
    <div className="min-h-screen font-sans">
      <SchemaMarkup />
      
      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 sm:h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-brand-blue-dark p-2 rounded-lg">
              <ThermometerSnowflake className="text-brand-blue-light w-6 h-6" />
            </div>
            <span className="font-bold text-xl sm:text-2xl tracking-tighter text-brand-blue-dark">
              FF <span className="text-brand-blue-light">CLIMATIZAÇÃO</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#servicos" className="text-slate-600 hover:text-brand-blue-dark font-medium transition-colors">Serviços</a>
            <a href="#beneficios" className="text-slate-600 hover:text-brand-blue-dark font-medium transition-colors">Por que nós?</a>
            <a href="#depoimentos" className="text-slate-600 hover:text-brand-blue-dark font-medium transition-colors">Depoimentos</a>
            <div className="flex items-center gap-2 px-3 py-1 bg-slate-100 rounded-full">
              <div className={`w-2 h-2 rounded-full ${isOpenNow ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
              <span className="text-xs font-bold uppercase tracking-widest text-slate-700">
                {isOpenNow ? 'Aberto Agora' : 'Fechado'}
              </span>
            </div>
            <a 
              href={getWhatsAppLink("Olá! Gostaria de solicitar um orçamento rápido.")}
              target="_blank"
              rel="noreferrer"
              className="bg-brand-accent hover:bg-orange-600 text-white px-6 py-2.5 rounded-full font-bold transition-all shadow-md hover:scale-105 active:scale-95"
            >
              Orçamento Rápido
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 text-slate-800">
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 top-16 bg-white z-40 p-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-lg font-bold text-slate-800">
              <a href="#servicos" onClick={() => setIsMenuOpen(false)}>Serviços</a>
              <a href="#beneficios" onClick={() => setIsMenuOpen(false)}>Diferenciais</a>
              <a href="#depoimentos" onClick={() => setIsMenuOpen(false)}>Feedback Clientes</a>
              <hr className="border-slate-100" />
              <a 
                href={getWhatsAppLink("Olá! Preciso de atendimento para meu ar-condicionado.")}
                className="bg-brand-accent text-white py-4 rounded-xl text-center shadow-lg"
              >
                Falar com Técnico no WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="pt-20">
        {/* HERO SECTION */}
        <section id="hero" className="relative py-16 md:py-24 overflow-hidden bg-gradient-to-br from-brand-blue-dark to-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 bg-brand-blue-light/20 text-brand-blue-light px-4 py-1.5 rounded-full mb-6 border border-brand-blue-light/30">
                <ShieldCheck size={18} />
                <span className="text-sm font-bold uppercase tracking-wider">Serviço Autorizado e Garantido</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] mb-6 tracking-tight">
                Sua Casa na <span className="text-brand-blue-light">Temperatura Perfeita</span> o Ano Todo.
              </h1>
              <p className="text-lg text-slate-300 mb-8 max-w-xl">
                Instalação profissional, higienização profunda e manutenção corretiva com atendimento no mesmo dia em SP. Reduza sua conta de luz em até 40% com o clima ideal.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <a 
                  href={getWhatsAppLink("Olá! Vi seu site e gostaria de agendar uma visita técnica.")}
                  className="bg-brand-accent hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-extrabold text-lg flex items-center justify-center gap-3 transition-all hover:scale-105 glow-animation"
                >
                  <MessageCircle fill="currentColor" />
                  AGENDAR VISITA AGORA
                </a>
                <div className="flex flex-col justify-center">
                  <p className="text-sm font-medium text-slate-400">Emergência? Ligue agora:</p>
                  <a href={`tel:${PHONE_NUMBER}`} className="text-xl font-bold hover:text-brand-blue-light transition-colors">(11) 9999-9999</a>
                </div>
              </div>

              <div className="flex items-center gap-4 border-t border-white/10 pt-8">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-slate-900 bg-slate-700 overflow-hidden">
                      <img src={`https://i.pravatar.cc/150?u=${i}`} alt="Avatar de Cliente" referrerPolicy="no-referrer" />
                    </div>
                  ))}
                </div>
                <div className="text-sm">
                  <div className="flex items-center gap-1 text-yellow-400">
                    {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                  </div>
                  <p className="text-slate-400"><span className="font-bold text-white">+1.500 Ambientes</span> climatizados em 2024</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative hidden md:block"
            >
              <div className="absolute -inset-4 bg-brand-blue-light/20 blur-3xl rounded-full" />
              <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=800&auto=format&fit=crop" 
                  alt="Técnico de Ar Condicionado trabalhando" 
                  className="w-full h-auto"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-6 left-6 right-6 bg-white/10 backdrop-blur-lg p-4 rounded-xl border border-white/20">
                  <div className="flex items-center gap-3">
                    <div className="bg-green-500 p-2 rounded-lg">
                      <Activity className="text-white w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs uppercase font-bold text-slate-300">Performance Garantida</p>
                      <p className="text-sm font-bold">Resfriamento imediato com baixo consumo</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* SOLUÇÕES GRID */}
        <section id="servicos" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <span className="text-brand-blue-light font-bold uppercase tracking-widest text-sm mb-2 block">Nossas Soluções</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-brand-blue-dark">Como podemos ajudar você hoje?</h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { 
                  title: "Instalação Profissional", 
                  desc: "Split, Cassete e Multi-Split com cálculo de BTUs e garantia total de fábrica.", 
                  icon: <Zap className="w-8 h-8" />,
                  link: "Gostaria de um orçamento para instalação de ar-condicionado."
                },
                { 
                  title: "Higienização Deep-Clean", 
                  desc: "Limpeza antimicrobiana que elimina ácaros e fungos, melhorando a saúde e a conta de luz.", 
                  icon: <Wind className="w-8 h-8" />,
                  link: "Quero agendar a higienização completa dos meus aparelhos."
                },
                { 
                  title: "Manutenção Corretiva", 
                  desc: "O ar parou de gelar? Barulho estranho? Consertos rápidos no local com peças originais.", 
                  icon: <Wrench className="w-8 h-8" />,
                  link: "Meu ar-condicionado não está funcionando corretamente, preciso de conserto."
                },
                { 
                  title: "Contratos PMOC", 
                  desc: "Plano de manutenção obrigatório para empresas. Fique em dia com a Anvisa.", 
                  icon: <CheckCircle className="w-8 h-8" />,
                  link: "Gostaria de informações sobre contrato PMOC para minha empresa."
                }
              ].map((service, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ y: -5 }}
                  className="p-8 rounded-2xl bg-slate-50 border border-slate-100 transition-all hover:shadow-xl hover:bg-white group"
                >
                  <div className="bg-brand-blue-dark text-brand-blue-light w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-blue-light group-hover:text-white transition-colors">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-brand-blue-dark">{service.title}</h3>
                  <p className="text-slate-600 mb-6 text-sm leading-relaxed">{service.desc}</p>
                  <a 
                    href={getWhatsAppLink(service.link)}
                    className="text-brand-blue-light font-bold inline-flex items-center gap-1 hover:gap-2 transition-all"
                  >
                    Saiba mais <ChevronRight size={16} />
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* BENEFÍCIOS / OBJEÇÕES */}
        <section id="beneficios" className="py-20 bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold mb-8">Por que confiar na FF Climatização?</h2>
              <ul className="space-y-6">
                {[
                  { title: "Pontualidade Rigorosa", desc: "Chegamos no horário marcado e avisamos por WhatsApp quando estamos a caminho." },
                  { title: "Limpeza Pós-Serviço", desc: "Não deixamos sujeira ou restos de material na parede ou no chão do seu ambiente." },
                  { title: "Garantia Estendida", desc: "Oferecemos garantia de 12 meses em nossas instalações e peças trocadas." },
                  { title: "Técnicos Credenciados", desc: "Equipe treinada pelos principais fabricantes (LG, Samsung, Daikin, Gree)." }
                ].map((item, idx) => (
                  <motion.li 
                    key={idx} 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className="flex-shrink-0 mt-1">
                      <CheckCircle className="text-brand-blue-light w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                      <p className="text-slate-400 text-sm">{item.desc}</p>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </div>
            <div className="bg-brand-blue-dark/50 p-8 rounded-3xl border border-white/10">
              <div className="flex flex-col gap-6 text-center">
                <Clock className="w-16 h-16 text-brand-accent mx-auto" />
                <h3 className="text-2xl font-bold">Plantão Técnico em SP</h3>
                <p className="text-slate-300">Precisa de atendimento urgente? Nossa frota está distribuída estrategicamente para chegar até você em tempo recorde.</p>
                <div className="bg-slate-800 p-6 rounded-2xl">
                  <p className="text-3xl font-black text-brand-accent mb-2">30-90 Minutos</p>
                  <p className="text-xs uppercase tracking-widest text-slate-400 font-bold">Tempo médio de resposta emergencial</p>
                </div>
                <a 
                  href={getWhatsAppLink("PRECISO DE SUPORTE URGENTE!")}
                  className="bg-white text-brand-blue-dark py-4 rounded-xl font-black hover:bg-brand-blue-light hover:text-white transition-all shadow-xl"
                >
                  SOLICITAR SUPORTE AGORA
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* DEPOIMENTOS */}
        <section id="depoimentos" className="py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-extrabold text-brand-blue-dark">O que dizem nossos clientes</h2>
              <div className="flex justify-center gap-1 mt-4 text-brand-accent">
                {[1,2,3,4,5].map(i => <Star key={i} fill="currentColor" />)}
              </div>
              <p className="text-slate-600 mt-2">Média 4.9/5 estrelas baseada em 340+ avaliações</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: "Ricardo M.", role: "Proprietário de Restaurante", text: "O contrato PMOC da FF salvou meu estabelecimento das multas da Anvisa. Técnicos super educados e o serviço é impecável." },
                { name: "Juliana Santos", role: "Arquiteta", text: "Recomendo para todos os meus clientes. A instalação é limpa e eles realmente entendem de design e estética." },
                { name: "Carlos Eduardo", role: "Morador do Morumbi", text: "Liguei em uma quarta às 18h e no outro dia cedo já estavam aqui consertando meu ar. Rapidez sem igual." }
              ].map((testi, idx) => (
                <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 italic relative">
                  <div className="absolute -top-4 left-8 text-brand-blue-light/20 text-6xl font-serif">“</div>
                  <p className="text-slate-700 mb-6 relative z-10">{testi.text}</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-brand-blue-dark flex items-center justify-center text-brand-blue-light font-bold">
                      {testi.name[0]}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 not-italic">{testi.name}</p>
                      <p className="text-xs text-slate-500 not-italic uppercase font-bold">{testi.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="py-20 bg-brand-blue-light">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-5xl font-black text-brand-blue-dark mb-6">Pronto para ter o ambiente ideal?</h2>
            <p className="text-xl text-brand-blue-dark/80 mb-10 font-medium">Não deixe para depois. O conforto da sua família ou equipe é nossa prioridade.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <a 
                href={getWhatsAppLink("Olá! Gostaria de falar com um atendente.")}
                className="bg-brand-blue-dark text-white px-10 py-5 rounded-2xl font-black text-xl shadow-2xl hover:scale-105 transition-all grow text-center"
              >
                ORÇAMENTO NO WHATSAPP
              </a>
              <a 
                href={`tel:${PHONE_NUMBER}`}
                className="bg-white/20 hover:bg-white/30 text-brand-blue-dark px-10 py-5 rounded-2xl font-black text-xl border-2 border-brand-blue-dark/20 transition-all grow text-center flex items-center justify-center gap-2"
              >
                <Phone size={24} /> LIGAR AGORA
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-brand-blue-dark text-white py-16">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <ThermometerSnowflake className="text-brand-blue-light w-8 h-8" />
              <span className="font-extrabold text-2xl tracking-tighter uppercase">FF CLIMATIZAÇÃO</span>
            </div>
            <p className="text-slate-400 mb-6 max-w-md">Liderança em climatização residencial e comercial com mais de 10 anos de experiência. Especialistas em conforto térmico e eficiência energética.</p>
            <div className="flex gap-4">
              <Activity className="text-brand-blue-light" />
              <Zap className="text-brand-blue-light" />
              <ShieldCheck className="text-brand-blue-light" />
            </div>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-6 text-brand-blue-light">Navegação</h4>
            <ul className="space-y-4 text-slate-400 font-medium">
              <li><a href="#hero" className="hover:text-white">Início</a></li>
              <li><a href="#servicos" className="hover:text-white">Serviços</a></li>
              <li><a href="#beneficios" className="hover:text-white">Diferenciais</a></li>
              <li><a href="#depoimentos" className="hover:text-white">Depoimentos</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-6 text-brand-blue-light">Contato</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li className="flex items-center gap-3"><MapPin size={18} className="text-brand-blue-light" /> {ADDRESS}</li>
              <li className="flex items-center gap-3"><Phone size={18} className="text-brand-blue-light" /> (11) 9999-9999</li>
              <li className="flex items-center gap-3"><MessageCircle size={18} className="text-brand-blue-light" /> {EMAIL}</li>
              <li className="mt-6 pt-6 border-t border-white/10">
                <p className="font-bold text-white mb-2">Horário de Funcionamento</p>
                <p>Seg - Sex: 08:00 às 18:00</p>
                <p>Sábado: 08:00 às 12:00</p>
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-xs font-bold uppercase tracking-widest">
          <p>© 2024 FF CLIMATIZAÇÃO - CNPJ: 00.000.000/0001-00</p>
          <p>Desenvolvido com foco em alta performance</p>
        </div>
      </footer>

      {/* FLOAT ACTION BAR (Mobile Only) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-200 p-3 flex gap-3 shadow-[0_-10px_20px_rgba(0,0,0,0.1)]">
        <a 
          href={`tel:${PHONE_NUMBER}`}
          className="flex-1 bg-slate-100 text-slate-800 flex items-center justify-center gap-2 h-14 rounded-xl font-bold active:scale-95 transition-transform"
        >
          <Phone size={20} /> Ligar
        </a>
        <a 
          href={getWhatsAppLink("Olá! Gostaria de um orçamento via WhatsApp.")}
          target="_blank"
          rel="noreferrer"
          className="flex-[2] bg-brand-accent text-white flex items-center justify-center gap-2 h-14 rounded-xl font-black text-lg active:scale-95 transition-transform shadow-lg shadow-orange-500/20"
        >
          <MessageCircle fill="currentColor" size={24} /> WhatsApp
        </a>
      </div>

      {/* WHATSAPP FLOAT (Desktop Only) */}
      <a 
        href={getWhatsAppLink("Olá! Gostaria de solicitar um orçamento.")}
        target="_blank"
        rel="noreferrer"
        className="hidden md:flex fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all group items-center gap-3 overflow-hidden max-w-[64px] hover:max-w-[300px]"
      >
        <MessageCircle fill="currentColor" size={32} className="shrink-0" />
        <span className="font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">Conversar no WhatsApp</span>
      </a>
    </div>
  );
}
