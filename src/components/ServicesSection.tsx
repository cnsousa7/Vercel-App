import { Zap, Shield, Clock, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

interface ServicesSectionProps {
  uf?: 'DF' | 'GO';
}

export default function ServicesSection({ uf = 'DF' }: ServicesSectionProps) {
  const isDF = uf === 'DF';

  const services = [
    {
      title: "Manutenção Elétrica",
      desc: isDF 
        ? "Instalações, reparos e manutenção preventiva para residências, comércios, condomínios e empresas."
        : "Reparos, instalações e manutenção elétrica para imóveis residenciais e comerciais.",
      icon: <Zap className="w-8 h-8 text-blue-600" />,
      link: "/servicos/manutencao-eletrica",
      image: "/optimized/images/eletrica.webp",
      imageAlt: "Manutenção elétrica em instalações residenciais e comerciais"
    },
    {
      title: "Manutenção Hidráulica",
      desc: isDF
        ? "Vazamentos, entupimentos, reparos e instalações hidráulicas para residências, empresas e condomínios."
        : "Consertos de vazamentos, desentupimentos, instalações e manutenção hidráulica residencial e predial.",
      icon: <Clock className="w-8 h-8 text-cyan-600" />,
      link: "/servicos/manutencao-hidraulica",
      image: "/optimized/images/hidraulica.webp",
      imageAlt: "Manutenção hidráulica para vazamentos, tubulações e instalações"
    },
    {
      title: "Manutenção Eletrônica",
      desc: isDF
        ? "Automação residencial, sistemas de segurança avançados e reparo de equipamentos eletrônicos de precisão."
        : "Reparo de portões eletrônicos, câmeras de segurança e manutenção de equipamentos eletrônicos do dia a dia.",
      icon: <Shield className="w-8 h-8 text-purple-600" />,
      link: "/servicos/manutencao-eletronica",
      image: "/optimized/images/eletronica.webp",
      imageAlt: "Manutenção eletrônica e reparo de sistemas e equipamentos"
    }
  ];

  return (
    <section id="servicos" className="cns-services-section cns-soft-section py-20 transition-colors duration-300">
      <div className="cns-services-particles pointer-events-none absolute inset-0" aria-hidden="true">
        {Array.from({ length: 14 }, (_, index) => <span key={index} />)}
      </div>
      <div className="container mx-auto">
        <div className="cns-services-heading text-center mb-16">
          <h2 className="cns-services-title text-3xl font-black tracking-tight text-gray-900 dark:text-white md:text-4xl">Nossos Serviços</h2>
          <p className="cns-services-description text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-lg">
            {isDF 
              ? "Serviços organizados por especialidade para residências, comércios, condomínios e empresas do Distrito Federal."
              : "Serviços de manutenção para imóveis residenciais e comerciais, conforme a necessidade de cada cliente."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="cns-service-card cns-glass-strong group overflow-hidden rounded-3xl shadow-xl shadow-slate-900/5 transition-all duration-200 hover:-translate-y-1 hover:shadow-2xl hover:shadow-cyan-900/10"
            >
              <Link
                href={service.link}
                className="block rounded-t-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500 focus-visible:ring-inset"
                aria-label={`Saiba mais sobre ${service.title.toLowerCase()}`}
              >
                <div className="cns-service-media relative h-52 overflow-hidden sm:h-56">
                  <div className="absolute inset-0 z-10 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                  <span className="cns-service-shine" aria-hidden="true" />
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-6 pb-4 sm:p-8 sm:pb-4">
                  <div className="cns-service-icon mb-5 inline-flex rounded-2xl bg-cyan-50 p-3 dark:bg-cyan-950/50">{service.icon}</div>
                  <h3 className="mb-3 text-2xl font-black text-gray-900 dark:text-white">{service.title}</h3>
                  <p className="mb-6 min-h-[80px] leading-relaxed text-gray-600 dark:text-gray-300">{service.desc}</p>
                  <span className="cns-service-card__link text-blue-700 dark:text-blue-300 font-semibold inline-flex items-center gap-2 group-hover:underline">
                    Saiba mais sobre {service.title.toLowerCase()} <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
              {service.title === 'Manutenção Hidráulica' && (
                <div className="flex flex-wrap gap-x-4 gap-y-2 px-6 pb-8 pt-2 text-sm sm:px-8" aria-label="Serviços hidráulicos específicos">
                  <span className="sr-only">Serviços hidráulicos específicos:</span>
                  <Link href="/servicos/encanador" className="text-cyan-700 dark:text-cyan-300 underline underline-offset-4">Encanador</Link>
                  <Link href="/servicos/caca-vazamentos" className="text-cyan-700 dark:text-cyan-300 underline underline-offset-4">Vazamentos</Link>
                  <Link href="/servicos/desentupimento" className="text-cyan-700 dark:text-cyan-300 underline underline-offset-4">Desentupimento</Link>
                  <Link href="/servicos/instalacao-hidraulica" className="text-cyan-700 dark:text-cyan-300 underline underline-offset-4">Instalação</Link>
                  <Link href="/servicos/manutencao-hidraulica-predial" className="text-cyan-700 dark:text-cyan-300 underline underline-offset-4">Predial</Link>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
