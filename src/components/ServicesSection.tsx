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
    <section id="servicos" className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">Nossos Serviços</h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-lg">
            {isDF 
              ? "Serviços organizados por especialidade para residências, comércios, condomínios e empresas do Distrito Federal."
              : "Serviços de manutenção para imóveis residenciais e comerciais, conforme a necessidade de cada cliente."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="cns-service-card group bg-white dark:bg-gray-900 rounded-xl shadow-lg transition-all duration-200 border border-gray-100 dark:border-gray-700 overflow-hidden"
            >
              <Link
                href={service.link}
                className="block rounded-t-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500 focus-visible:ring-inset"
                aria-label={`Saiba mais sobre ${service.title.toLowerCase()}`}
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-8 pb-4">
                  <div className="mb-6">{service.icon}</div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">{service.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-6 min-h-[80px]">{service.desc}</p>
                  <span className="cns-service-card__link text-blue-700 dark:text-blue-300 font-semibold inline-flex items-center gap-2 group-hover:underline">
                    Saiba mais sobre {service.title.toLowerCase()} <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
              {service.title === 'Manutenção Hidráulica' && (
                <div className="px-8 pb-8 pt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm" aria-label="Serviços hidráulicos específicos">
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
