import { CheckCircle, MapPin, Phone, Wrench } from 'lucide-react';
import Link from 'next/link';
import SEO from './SEO';
import Header from './Header';
import Footer from './Footer';
import Breadcrumbs from './Breadcrumbs';
import FAQ from './FAQ';
import ServiceSchema from './ServiceSchema';
import { CustomWhatsAppCta } from './cro/WhatsAppCta';
import { PhoneCta } from './cro/PhoneCta';
import type { LocalHydraulicContent } from '../lib/conteudo-hidraulica-local';

const SITE_URL = 'https://www.cnsousatec.com.br';

const relatedServiceLinks = [
  { href: '/servicos/encanador', label: 'Encanador' },
  { href: '/servicos/manutencao-hidraulica', label: 'Manutenção hidráulica' },
  { href: '/servicos/caca-vazamentos', label: 'Caça-vazamentos' },
  { href: '/servicos/desentupimento', label: 'Desentupimento' },
  { href: '/servicos/instalacao-hidraulica', label: 'Instalação hidráulica' },
  { href: '/servicos/manutencao-hidraulica-predial', label: 'Manutenção hidráulica predial' },
];

interface LocalHydraulicServiceLandingProps {
  content: LocalHydraulicContent;
}

function getServiceLabel(service: LocalHydraulicContent['service']) {
  return service === 'encanador' ? 'Encanador' : 'Manutenção hidráulica';
}

export default function LocalHydraulicServiceLanding({ content }: LocalHydraulicServiceLandingProps) {
  const serviceLabel = getServiceLabel(content.service);
  const canonical = `${SITE_URL}${content.path}`;
  const areaServed = [content.regionName, ...content.nearbyAreas];
  const relatedLinks = relatedServiceLinks.filter((link) => link.href !== `/servicos/${content.service}`);

  return (
    <>
      <SEO title={content.title} description={content.description} canonical={canonical} />
      <ServiceSchema
        name={`${serviceLabel} em ${content.regionName}`}
        serviceSlug={content.slug}
        canonicalUrl={canonical}
        description={content.description}
        serviceType={serviceLabel}
        areaServed={areaServed}
      />

      <Header />

      <main>
        <div className="container mx-auto px-4">
          <Breadcrumbs
            items={[
              { label: serviceLabel, href: `/servicos/${content.service}` },
              { label: content.regionName, href: content.path },
            ]}
          />
        </div>

        <section className="bg-gradient-to-br from-cyan-600 to-cyan-800 text-white py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="bg-cyan-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" aria-hidden="true">
                <MapPin className="w-10 h-10" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">{content.title.split(' | ')[0]}</h1>
              <p className="text-xl text-cyan-100 mb-8">{content.intro}</p>
              <p className="text-sm md:text-base text-cyan-100/90 mb-8">
                Solicitações em {content.regionName} e áreas próximas são avaliadas conforme o tipo de imóvel, o problema informado e a disponibilidade da equipe.
              </p>
              <CustomWhatsAppCta message={content.whatsappMessage} service={content.service} placement="local_hydraulic_hero">
                Solicitar orientação pelo WhatsApp
              </CustomWhatsAppCta>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white dark:bg-gray-900">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="grid md:grid-cols-2 gap-8 mb-14">
              <div className="rounded-xl border border-cyan-100 dark:border-gray-700 bg-cyan-50 dark:bg-gray-800 p-6">
                <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Regiões próximas consideradas</h2>
                <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                  {content.nearbyAreas.map((area) => (
                    <li key={area} className="flex gap-2 items-start">
                      <CheckCircle className="w-5 h-5 text-cyan-600 dark:text-cyan-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-gray-200 dark:border-gray-700 p-6">
                <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Tipos de imóvel</h2>
                <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                  {content.propertyTypes.map((propertyType) => (
                    <li key={propertyType} className="flex gap-2 items-start">
                      <CheckCircle className="w-5 h-5 text-cyan-600 dark:text-cyan-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{propertyType}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Problemas que podem ser avaliados</h2>
              <div className="grid md:grid-cols-2 gap-5 mb-14">
                {content.commonProblems.map((problem) => (
                  <div key={problem} className="flex gap-3 rounded-lg border border-gray-100 dark:border-gray-700 p-5">
                    <Wrench className="w-6 h-6 text-cyan-600 dark:text-cyan-400 flex-shrink-0 mt-1" aria-hidden="true" />
                    <p className="text-lg text-gray-700 dark:text-gray-300">{problem}</p>
                  </div>
                ))}
              </div>

              <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Como preparar o contato</h2>
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-8">{content.contactGuidance}</p>

              <div className="rounded-xl bg-cyan-50 dark:bg-gray-800 border border-cyan-100 dark:border-gray-700 p-6 md:p-8 mb-14">
                <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">O que o serviço pode envolver</h2>
                <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">{content.serviceScope}</p>
                <div className="flex flex-wrap items-center gap-4">
                  <CustomWhatsAppCta message={content.whatsappMessage} service={content.service} placement="local_hydraulic_mid">
                    Falar sobre meu problema
                  </CustomWhatsAppCta>
                  <PhoneCta
                    service={content.service}
                    placement="local_hydraulic_mid"
                    label={`Telefone para ${serviceLabel} em ${content.regionName}`}
                    className="inline-flex items-center gap-2 text-cyan-800 dark:text-cyan-200 font-semibold underline underline-offset-4"
                  >
                    <Phone className="w-5 h-5" aria-hidden="true" />
                    Ligar para orientação
                  </PhoneCta>
                </div>
              </div>

              <FAQ items={content.faq} title={`Dúvidas sobre ${serviceLabel.toLowerCase()} em ${content.regionName}`} />

              <nav aria-label="Outros serviços hidráulicos" className="border-t border-gray-200 dark:border-gray-700 pt-8 mt-14">
                <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Veja também</h2>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {relatedLinks.map((link) => (
                    <li key={link.href}>
                      <Link className="text-cyan-700 dark:text-cyan-300 underline underline-offset-4" href={link.href}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </section>

        <section className="bg-cyan-700 text-white py-14">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-5">Precisa de {serviceLabel.toLowerCase()} em {content.regionName}?</h2>
            <p className="text-xl mb-8 text-cyan-100">Envie a região, o tipo de imóvel e os detalhes do problema para verificar a disponibilidade.</p>
            <CustomWhatsAppCta message={content.whatsappMessage} service={content.service} placement="local_hydraulic_bottom">
              Solicitar avaliação pelo WhatsApp
            </CustomWhatsAppCta>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
