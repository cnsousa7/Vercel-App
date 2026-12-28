import { CheckCircle2, Phone, MapPin } from 'lucide-react';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { UrgentMaintenanceCta, ExpressQuoteCta } from '../components/cro/WhatsAppCta';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SchemaLocalBusiness from '../components/SchemaLocalBusiness';
import SEO from '../components/SEO';

const ServicesSection = dynamic(() => import('../components/ServicesSection'));
const Testimonials = dynamic(() => import('../components/Testimonials'));
const FAQ = dynamic(() => import('../components/FAQ'));

const conversionFaq = [
  {
    question: 'Quais serviços de manutenção a CNSOUSATEC oferece?',
    answer: 'A CNSOUSATEC oferece manutenção elétrica, hidráulica e eletrônica, incluindo reparos, instalações, avaliação de falhas e adequações conforme o tipo de imóvel e o escopo solicitado.',
  },
  {
    question: 'A empresa atende residências e empresas?',
    answer: 'Sim. As solicitações podem ser avaliadas para residências, comércios, condomínios e empresas. Informe o tipo de imóvel e o problema no primeiro contato.',
  },
  {
    question: 'A CNSOUSATEC atende em Águas Lindas de Goiás?',
    answer: 'A empresa recebe solicitações de Águas Lindas de Goiás. Informe o bairro ou a localidade, o tipo de serviço e os detalhes do problema para confirmar a disponibilidade.',
  },
  {
    question: 'Como solicitar um orçamento?',
    answer: 'Envie uma mensagem pelo WhatsApp com sua cidade ou região, o tipo de imóvel, o serviço necessário e, quando for seguro, fotos ou vídeos do problema. O orçamento depende do escopo e das informações disponíveis.',
  },
  {
    question: 'Como funciona a avaliação?',
    answer: 'A equipe analisa as informações iniciais, orienta os próximos passos e confirma se é necessária uma avaliação no local. O prazo, os materiais e o escopo são definidos conforme cada solicitação.',
  },
  {
    question: 'Quais serviços elétricos e hidráulicos são realizados?',
    answer: 'Entre as solicitações estão reparos elétricos, quadros e instalações, além de vazamentos, entupimentos, registros, tubulações e instalações hidráulicas. A disponibilidade deve ser confirmada para cada caso.',
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <SEO
        title="Manutenção em Brasília e Águas Lindas | CNSOUSATEC"
        description="Manutenção elétrica, hidráulica e eletrônica em Brasília e Águas Lindas de Goiás. Atendimento para residências, comércios, condomínios e empresas."
        canonical="https://www.cnsousatec.com.br/"
        ogImage="/CNSOUSATEC-logo-restored.png"
        ogImageAlt="Logo oficial da CNSOUSATEC"
      />

      <SchemaLocalBusiness />
      <Header />

      <main>
        {/* Hero Section */}
        <section className="cns-hero relative isolate overflow-hidden bg-slate-950 py-16 transition-colors duration-300 sm:py-24">
          <Image
            src="/CNSOUSATEC-hero-logo.webp"
            alt=""
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            aria-hidden="true"
            className="pointer-events-none object-cover object-center opacity-35 mix-blend-screen"
          />
          <div className="pointer-events-none absolute inset-0 bg-slate-950/65" />
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-cyan-400/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-blue-600/30 blur-3xl" />
          <div className="cns-grid-bg pointer-events-none absolute inset-0 opacity-40" />
          <div className="cns-hero-depth pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="cns-hero-ring cns-hero-ring-one" />
            <div className="cns-hero-ring cns-hero-ring-two" />
            <div className="cns-hero-particles">
              {Array.from({ length: 16 }, (_, index) => <span key={index} />)}
            </div>
          </div>
          <div className="container relative z-10 mx-auto">
            <div className="cns-hero__content mx-auto max-w-5xl text-center text-white">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-white/10 px-4 py-2 text-sm font-semibold text-cyan-100 backdrop-blur-md">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-300" />
                Manutenção para o seu imóvel
              </div>
              <p className="mb-4 text-base font-semibold text-cyan-100 sm:text-lg">
                Para residências, comércios, condomínios e empresas.
              </p>
              <h1 className="mb-6 text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
                Manutenção elétrica, hidráulica e eletrônica em Brasília e Águas Lindas de Goiás.
              </h1>
              <p className="mx-auto mb-10 max-w-3xl text-lg leading-relaxed text-slate-200 sm:text-xl md:text-2xl">
                Atendimento especializado para residências, comércios, condomínios e empresas no Distrito Federal e em Águas Lindas de Goiás. Solicite uma avaliação e orçamento pelo WhatsApp.
              </p>
              <div className="cns-hero__cta-row flex-col justify-center sm:flex-row">
                <UrgentMaintenanceCta />
                <ExpressQuoteCta />
              </div>
              <div className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-3 text-left sm:grid-cols-3">
                {['Elétrica', 'Hidráulica', 'Eletrônica'].map((item) => (
                  <div key={item} className="rounded-2xl border border-white/15 bg-white/10 p-4 text-center text-sm font-semibold text-slate-100 backdrop-blur-md">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <ServicesSection uf="DF" />

        <section className="bg-white py-16 transition-colors duration-300 dark:bg-gray-900 sm:py-20">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-5 text-gray-900 dark:text-white">
              Manutenção para imóveis no Distrito Federal e em Águas Lindas de Goiás
            </h2>
            <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300">
              A CNSOUSATEC recebe solicitações de serviços elétricos, hidráulicos e eletrônicos para residências, estabelecimentos comerciais, condomínios e empresas em Brasília, nas regiões do Distrito Federal e em Águas Lindas de Goiás. Informe sua localização e o problema para confirmar a disponibilidade e receber orientação sobre o próximo passo.
            </p>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="cns-soft-section py-20 transition-colors duration-300">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="md:w-1/2">
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900 dark:text-white">Por que escolher a Cnsousatec?</h2>
                <div className="space-y-4">
                  {[
                    "Atendimento para residências, comércios, condomínios e empresas",
                    "Orientação inicial pelo WhatsApp e telefone",
                    "Avaliação conforme o tipo de problema",
                    "Orçamento definido de acordo com o escopo",
                    "Serviços organizados por especialidade"
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700 dark:text-gray-300 text-lg">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="md:w-1/2 bg-blue-50 dark:bg-gray-800 p-8 rounded-2xl border border-blue-100 dark:border-gray-700">
                <h3 className="text-2xl font-bold mb-4 text-blue-900 dark:text-blue-100">Solicite uma Visita</h3>
                <p className="text-blue-800 dark:text-blue-200 mb-6">
                  Envie os detalhes do problema para avaliarmos a necessidade e orientarmos os próximos passos.
                </p>
                <UrgentMaintenanceCta className="w-full" />
              </div>
            </div>
          </div>
        </section>

        <Testimonials uf="DF" />

        <FAQ items={conversionFaq} />

        {/* Contact Section */}
        <section id="contato" className="cns-contact-section py-20 transition-colors duration-300 relative overflow-hidden">
          <div className="cns-contact-orb cns-contact-orb-one" aria-hidden="true" />
          <div className="cns-contact-orb cns-contact-orb-two" aria-hidden="true" />
          <div className="cns-contact-grid pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="cns-contact-rings pointer-events-none absolute inset-0" aria-hidden="true">
            <span />
            <span />
          </div>
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="cns-contact-heading text-center mb-16">
              <span className="cns-contact-kicker">Conecte-se com a nossa equipe</span>
              <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-300 bg-clip-text text-transparent mb-6">Vamos Conversar?</h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">Estamos aqui para transformar suas ideias em soluções reais</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {/* Contact Info Card */}
              <div className="cns-liquid-card group relative">
                <div className="cns-liquid-glow cns-liquid-glow-blue" aria-hidden="true" />
                <div className="cns-liquid-card__inner relative p-10 md:p-12">
                  <h3 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900 dark:text-white">Entre em Contato</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-12 text-lg">Informe sua necessidade para receber orientação sobre o serviço adequado.</p>
                  
                  <div className="space-y-6">
                    <a href="tel:+5561992743428" className="cns-contact-detail group/item">
                      <span className="cns-contact-icon"><Phone className="w-6 h-6" /></span>
                      <span><span className="cns-contact-label">Telefone</span><span className="cns-contact-value">(61) 99274-3428</span></span>
                    </a>
                    <a href="https://maps.app.goo.gl/Fb2ZEqK4GDkb72mn9" target="_blank" rel="noopener noreferrer" className="cns-contact-detail group/item" aria-label="Abrir a localização da Cnsousatec no Google Maps">
                      <span className="cns-contact-icon"><MapPin className="w-6 h-6" /></span>
                      <span><span className="cns-contact-label">Localização</span><span className="cns-contact-value">Brasília - DF</span></span>
                    </a>
                  </div>
                </div>
              </div>
              
              {/* CTA Card */}
              <div className="cns-liquid-card cns-liquid-card--green group relative">
                <div className="cns-liquid-glow cns-liquid-glow-green" aria-hidden="true" />
                <div className="cns-liquid-card__inner relative p-10 md:p-12 flex flex-col justify-center">
                  <h3 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900 dark:text-white">Mande uma Mensagem</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-10 text-lg leading-relaxed">
                    Prefere um atendimento instantâneo? Clique no botão abaixo e fale diretamente com nossa equipe pelo WhatsApp.
                  </p>
                  <ExpressQuoteCta className="w-full py-6 rounded-3xl text-xl shadow-2xl shadow-green-500/30" />
                  <p className="text-center mt-8 text-sm text-gray-500 dark:text-gray-400">Envie a cidade, o tipo de serviço e, se possível, fotos do problema.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
