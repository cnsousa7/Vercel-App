import SEO from '../../components/SEO';
import Header from '../../components/Header';
import ServiceSchema from '../../components/ServiceSchema';
import Breadcrumbs from '../../components/Breadcrumbs';
import Footer from '../../components/Footer';
import FAQ from '../../components/FAQ';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Cpu, CheckCircle, Wrench, Zap, Settings } from 'lucide-react';
import { ExpressQuoteCta, UrgentMaintenanceCta } from '../../components/cro/WhatsAppCta';
import { regioesAdministrativasDf } from '../../lib/areas-atendimento';

export default function ManutencaoEletronica() {
  return (
    <>
      <SEO
        title="Manutenção Eletrônica em Brasília e no DF | CNSOUSATEC"
        description="Manutenção eletrônica, reparo de placas, automação e sistemas de controle em Brasília, nas regiões do Distrito Federal e em Águas Lindas de Goiás."
        canonical="https://www.cnsousatec.com.br/servicos/manutencao-eletronica"
      />
      <ServiceSchema 
        name="Manutenção Eletrônica Brasília e Águas Lindas"
        serviceSlug="manutencao-eletronica"
        canonicalUrl="https://www.cnsousatec.com.br/servicos/manutencao-eletronica"
        description="Conserto de placas eletrônicas e manutenção de equipamentos em Brasília, nas Regiões Administrativas do Distrito Federal e em Águas Lindas de Goiás."
        serviceType="Manutenção eletrônica"
        areaServed={['Brasília', 'Distrito Federal', 'Águas Lindas de Goiás', ...regioesAdministrativasDf]}
      />

      <Header />

      <main>
        <div className="container mx-auto px-4">
          <Breadcrumbs items={[{ label: 'Manutenção Eletrônica', href: '/servicos/manutencao-eletronica' }]} />
        </div>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-purple-600 to-purple-800 text-white py-16">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl mx-auto text-center"
            >
              <div className="bg-purple-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Cpu className="w-10 h-10" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Manutenção Eletrônica Especializada em Brasília
              </h1>
              <p className="text-xl text-purple-100 mb-8">
                Reparo e manutenção de equipamentos eletrônicos, sistemas de automação e controle industrial no Distrito Federal
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <ExpressQuoteCta />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Conteúdo Principal */}
        <section className="py-16 bg-white dark:bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
                  Soluções Completas em Manutenção Eletrônica
                </h2>

                <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  A <strong>Cnsousatec</strong> é especializada em manutenção eletrônica, oferecendo serviços de alta qualidade para empresas que dependem de equipamentos eletrônicos e sistemas automatizados em suas operações. Nossa equipe tem vasta experiência no diagnóstico, reparo e manutenção de uma ampla gama de dispositivos eletrônicos, desde equipamentos simples até sistemas complexos de automação industrial.
                </p>

                <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  Entendemos que a parada de equipamentos eletrônicos pode causar sérios prejuízos à produtividade e ao faturamento das empresas. Por isso, trabalhamos com agilidade e eficiência, utilizando ferramentas de diagnóstico avançadas e peças de reposição originais ou equivalentes de alta qualidade. Nosso objetivo é minimizar o tempo de inatividade e garantir que seus equipamentos voltem a funcionar com máxima performance.
                </p>

                <h2 className="text-3xl font-bold mb-6 mt-12 text-gray-900 dark:text-white">
                  Serviços de Manutenção Eletrônica
                </h2>

                <div className="grid md:grid-cols-2 gap-6 mb-12">
                  <div className="flex gap-3">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-lg mb-2 text-gray-900 dark:text-white">Reparo de Placas Eletrônicas</h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        Diagnóstico e reparo de placas de circuito impresso, substituição de componentes SMD e PTH.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-lg mb-2 text-gray-900 dark:text-white">Manutenção de Inversores de Frequência</h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        Reparo e calibração de inversores de frequência de diversas marcas e modelos.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-lg mb-2 text-gray-900 dark:text-white">Sistemas de Automação</h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        Manutenção de CLPs, IHMs, sensores e atuadores em sistemas automatizados.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-lg mb-2 text-gray-900 dark:text-white">Fontes e Nobreaks</h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        Reparo de fontes de alimentação, nobreaks e sistemas de energia ininterrupta.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-lg mb-2 text-gray-900 dark:text-white">Instrumentação Industrial</h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        Calibração e manutenção de instrumentos de medição e controle de processos.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-lg mb-2 text-gray-900 dark:text-white">Sistemas de Controle</h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        Manutenção de sistemas de controle de temperatura, pressão e outras variáveis.
                      </p>
                    </div>
                  </div>
                </div>

                <h2 className="text-3xl font-bold mb-6 mt-12 text-gray-900 dark:text-white">
                  Diferenciais da Cnsousatec
                </h2>

                <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  A manutenção eletrônica exige conhecimento especializado, ferramentas adequadas e experiência prática. A Cnsousatec recebe solicitações de diagnóstico, reparo e manutenção conforme o equipamento, o ambiente de operação e a disponibilidade do atendimento.
                </p>

                <div className="grid md:grid-cols-3 gap-6 mb-12">
                  <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                    <Wrench className="w-12 h-12 text-purple-600 dark:text-purple-400 mb-4" />
                    <h3 className="font-bold text-xl mb-3 text-gray-900 dark:text-white">Equipamentos Modernos</h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Utilizamos osciloscópios, multímetros de precisão e estações de solda profissionais.
                    </p>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                    <Zap className="w-12 h-12 text-purple-600 dark:text-purple-400 mb-4" />
                    <h3 className="font-bold text-xl mb-3 text-gray-900 dark:text-white">Diagnóstico Preciso</h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Identificamos rapidamente a causa raiz dos problemas, economizando tempo e recursos.
                    </p>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                    <Settings className="w-12 h-12 text-purple-600 dark:text-purple-400 mb-4" />
                    <h3 className="font-bold text-xl mb-3 text-gray-900 dark:text-white">Peças de Qualidade</h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Trabalhamos apenas com componentes originais ou equivalentes certificados.
                    </p>
                  </div>
                </div>

                <h2 className="text-3xl font-bold mb-6 mt-12 text-gray-900 dark:text-white">
                  Manutenção Preventiva de Equipamentos Eletrônicos
                </h2>

                <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  Além da manutenção corretiva, oferecemos planos de manutenção preventiva para equipamentos eletrônicos. Esse tipo de serviço é fundamental para aumentar a vida útil dos equipamentos, reduzir custos com reparos emergenciais e evitar paradas não programadas na produção. A manutenção preventiva inclui limpeza interna, verificação de componentes, testes de funcionamento, atualização de firmware quando aplicável e substituição de peças desgastadas.
                </p>

                <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  Nossos planos de manutenção são personalizados de acordo com as necessidades de cada cliente, levando em consideração o tipo de equipamento, o ambiente de operação e a criticidade do sistema. Realizamos visitas periódicas programadas, gerando relatórios detalhados sobre o estado dos equipamentos e recomendações de melhorias.
                </p>

                <h2 className="text-3xl font-bold mb-6 mt-12 text-gray-900 dark:text-white">
                  Automação Industrial e Sistemas de Controle
                </h2>

                <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  A automação industrial é uma área em constante evolução, e a Cnsousatec acompanha as últimas tendências e tecnologias do setor. Prestamos serviços de manutenção em sistemas de automação baseados em CLPs (Controladores Lógicos Programáveis) de marcas como Siemens, Allen-Bradley, Schneider Electric, WEG e outras. Também trabalhamos com interfaces homem-máquina (IHM), sistemas SCADA, redes industriais e protocolos de comunicação como Profibus, Modbus e Ethernet/IP.
                </p>

                <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  Nossa equipe está capacitada para realizar programação e parametrização de equipamentos, troubleshooting de redes industriais, atualização de software e integração de novos dispositivos aos sistemas existentes. Oferecemos suporte especializado para garantir que seus processos automatizados operem com máxima eficiência e confiabilidade.
                </p>

                <h2 className="text-3xl font-bold mb-6 mt-12 text-gray-900 dark:text-white">
                  Atendimento em Todo o Distrito Federal
                </h2>

                <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  A Cnsousatec recebe solicitações em Brasília, nas regiões administrativas do Distrito Federal e em Águas Lindas de Goiás. Informe a localidade, o tipo de equipamento e a urgência para que a equipe confirme a possibilidade de atendimento.
                </p>

                <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  Seja para o reparo de um único equipamento ou para a manutenção de todo o seu parque industrial, estamos prontos para atender sua necessidade com excelência, pontualidade e preços competitivos. Entre em contato conosco e solicite um orçamento sem compromisso. Nossa equipe de atendimento está pronta para esclarecer todas as suas dúvidas e oferecer a melhor solução para o seu caso.
                </p>

                <FAQ
                  title="Dúvidas sobre manutenção eletrônica"
                  items={[
                    {
                      question: 'Quais equipamentos eletrônicos podem ser avaliados?',
                      answer: 'A solicitação pode envolver placas eletrônicas, inversores de frequência, fontes, nobreaks, CLPs, IHMs, sensores, instrumentos e sistemas de controle. A compatibilidade e o escopo devem ser confirmados conforme o equipamento.',
                    },
                    {
                      question: 'A manutenção eletrônica atende empresas e indústrias?',
                      answer: 'Sim. O atendimento pode ser avaliado para empresas, comércios, ambientes industriais e outros imóveis do Distrito Federal e de Águas Lindas de Goiás, conforme a disponibilidade da equipe.',
                    },
                    {
                      question: 'O que devo enviar no primeiro contato?',
                      answer: 'Informe a região, o equipamento, a marca ou modelo quando disponível, o sintoma observado e quando a falha começou. Fotos da identificação e vídeos do comportamento podem ajudar na triagem, quando for seguro enviá-los.',
                    },
                    {
                      question: 'É possível solicitar manutenção preventiva?',
                      answer: 'Sim. A necessidade pode ser avaliada para inspeções, limpeza, testes, substituição preventiva de componentes e acompanhamento periódico, conforme a criticidade e as condições de operação do equipamento.',
                    },
                  ]}
                />

                <nav aria-label="Serviços relacionados de manutenção" className="mt-14 border-t border-gray-200 dark:border-gray-700 pt-8">
                  <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Veja também</h2>
                  <ul className="grid sm:grid-cols-2 gap-3">
                    <li><Link href="/servicos/manutencao-eletrica" className="text-purple-700 dark:text-purple-300 underline underline-offset-4">Manutenção elétrica</Link></li>
                    <li><Link href="/servicos/manutencao-hidraulica" className="text-purple-700 dark:text-purple-300 underline underline-offset-4">Manutenção hidráulica</Link></li>
                    <li><Link href="/servicos/manutencao-hidraulica-predial" className="text-purple-700 dark:text-purple-300 underline underline-offset-4">Manutenção predial</Link></li>
                    <li><Link href="/servicos/instalacao-hidraulica" className="text-purple-700 dark:text-purple-300 underline underline-offset-4">Instalação hidráulica</Link></li>
                  </ul>
                </nav>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-purple-600 dark:bg-purple-900 text-white py-16 transition-colors duration-300">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Precisa de Manutenção Eletrônica?
              </h2>
              <p className="text-xl mb-8 text-purple-100">
                Entre em contato agora e receba um orçamento personalizado
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <UrgentMaintenanceCta />
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
