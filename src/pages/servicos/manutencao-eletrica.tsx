import SEO from '../../components/SEO';
import Header from '../../components/Header';
import ServiceSchema from '../../components/ServiceSchema';
import Breadcrumbs from '../../components/Breadcrumbs';
import Footer from '../../components/Footer';
import FAQ from '../../components/FAQ';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Zap, CheckCircle, Shield, Clock, Award } from 'lucide-react';
import { ExpressQuoteCta, UrgentMaintenanceCta } from '../../components/cro/WhatsAppCta';
import { regioesAdministrativasDf } from '../../lib/areas-atendimento';

export default function ManutencaoEletrica() {
  return (
    <>
      <SEO
        title="Manutenção elétrica em Brasília e no DF | CNSOUSATEC"
        description="Manutenção elétrica para residências, comércios, condomínios e empresas em Brasília, nas Regiões Administrativas do Distrito Federal e em Águas Lindas de Goiás."
        canonical="https://www.cnsousatec.com.br/servicos/manutencao-eletrica"
      />
      <ServiceSchema 
        name="Manutenção elétrica em Brasília e nas regiões do Distrito Federal"
        serviceSlug="manutencao-eletrica"
        canonicalUrl="https://www.cnsousatec.com.br/servicos/manutencao-eletrica"
        description="Serviços elétricos e reparos em Brasília, nas regiões do Distrito Federal e em Águas Lindas de Goiás."
        serviceType="Manutenção elétrica"
        areaServed={['Brasília', 'Distrito Federal', 'Águas Lindas de Goiás', ...regioesAdministrativasDf]}
      />

      <Header />

      <main>
        <div className="container mx-auto px-4">
          <Breadcrumbs items={[{ label: 'Manutenção Elétrica', href: '/servicos/manutencao-eletrica' }]} />
        </div>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-blue-600 to-blue-800 dark:from-blue-900 dark:to-blue-950 text-white py-16 transition-colors duration-300">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl mx-auto text-center"
            >
              <div className="bg-blue-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Zap className="w-10 h-10" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Manutenção Elétrica Profissional em Brasília
              </h1>
              <p className="text-xl text-blue-100 mb-8">
                Soluções completas em instalações e manutenção elétrica para empresas, condomínios e prédios comerciais no Distrito Federal
              </p>
              <ExpressQuoteCta />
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
                  Serviços Especializados em Manutenção Elétrica
                </h2>

                <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  A <strong>Cnsousatec</strong> recebe solicitações de manutenção elétrica no Distrito Federal para empresas, condomínios, comércios e residências. O escopo é definido conforme o tipo de instalação, o problema informado e a disponibilidade do atendimento.
                </p>

                <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  A segurança deve orientar qualquer intervenção elétrica. Ao solicitar uma avaliação, informe o tipo de imóvel, o quadro ou circuito envolvido e os sinais observados. A necessidade de visita, materiais, prazo e orçamento deve ser confirmada para cada caso.
                </p>

                <h2 className="text-3xl font-bold mb-6 mt-12 text-gray-900 dark:text-white">
                  Nossos Serviços de Manutenção Elétrica
                </h2>

                <div className="grid md:grid-cols-2 gap-6 mb-12">
                  <div className="flex gap-3">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-lg mb-2 text-gray-900 dark:text-white">Instalações Elétricas Completas</h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        Projetos e execução de instalações elétricas para novos empreendimentos, expansões e reformas.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-lg mb-2 text-gray-900 dark:text-white">Manutenção Preventiva</h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        Inspeções periódicas para identificar e corrigir problemas antes que se tornem emergências.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-lg mb-2 text-gray-900 dark:text-white">Manutenção Corretiva</h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        Avaliação de reparos e falhas elétricas conforme o problema informado e a disponibilidade.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-lg mb-2 text-gray-900 dark:text-white">Quadros de Distribuição</h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        Instalação, adequação e manutenção de quadros elétricos e painéis de comando.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-lg mb-2 text-gray-900 dark:text-white">Iluminação Industrial e Comercial</h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        Projetos de iluminação eficiente com tecnologia LED e sistemas inteligentes.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-lg mb-2 text-gray-900 dark:text-white">Aterramento e SPDA</h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        Sistemas de aterramento e proteção contra descargas atmosféricas (para-raios).
                      </p>
                    </div>
                  </div>
                </div>

                <h2 className="text-3xl font-bold mb-6 mt-12 text-gray-900 dark:text-white">
                  Por Que Escolher a Cnsousatec?
                </h2>

                <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  Quando se trata de manutenção elétrica, a escolha do prestador de serviços é crucial para garantir segurança, qualidade e tranquilidade. A Cnsousatec se destaca no mercado por diversos motivos que fazem a diferença no resultado final do trabalho.
                </p>

                <div className="grid md:grid-cols-3 gap-6 mb-12">
                  <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                    <Shield className="w-12 h-12 text-blue-600 dark:text-blue-400 mb-4" />
                    <h3 className="font-bold text-xl mb-3 text-gray-900 dark:text-white">Segurança na avaliação</h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      A equipe orienta a forma adequada de descrever o problema e os cuidados iniciais antes de qualquer avaliação.
                    </p>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                    <Clock className="w-12 h-12 text-blue-600 dark:text-blue-400 mb-4" />
                    <h3 className="font-bold text-xl mb-3 text-gray-900 dark:text-white">Disponibilidade a confirmar</h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Informe a região e a urgência do problema para que a equipe confirme a possibilidade de atendimento.
                    </p>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                    <Award className="w-12 h-12 text-blue-600 dark:text-blue-400 mb-4" />
                    <h3 className="font-bold text-xl mb-3 text-gray-900 dark:text-white">Escopo adequado ao imóvel</h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      O serviço e os materiais necessários dependem das características da instalação e devem ser definidos no atendimento.
                    </p>
                  </div>
                </div>

                <h2 className="text-3xl font-bold mb-6 mt-12 text-gray-900 dark:text-white">
                  Manutenção Elétrica para Empresas e Condomínios
                </h2>

                <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  Empresas e condomínios possuem necessidades específicas quando o assunto é infraestrutura elétrica. A demanda por energia é constante e qualquer interrupção pode causar prejuízos significativos. Por isso, oferecemos planos de manutenção preventiva personalizados, que incluem inspeções regulares, testes de equipamentos, verificação de conexões e identificação precoce de problemas.
                </p>

                <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  Nossa equipe está preparada para trabalhar em ambientes comerciais e residenciais de grande porte, respeitando os horários de funcionamento e minimizando qualquer impacto nas atividades diárias. Realizamos serviços de adequação de carga, modernização de instalações antigas, instalação de geradores de emergência, sistemas de energia solar e muito mais.
                </p>

                <h2 className="text-3xl font-bold mb-6 mt-12 text-gray-900 dark:text-white">
                  Atendimento em Brasília, nas regiões do Distrito Federal e em Águas Lindas de Goiás
                </h2>

                <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  A solicitação pode ser avaliada para Brasília, as 35 Regiões Administrativas do Distrito Federal e Águas Lindas de Goiás. Informe a cidade, a região e o tipo de imóvel para confirmar a disponibilidade.
                </p>

                <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  Envie pelo WhatsApp o tipo de serviço, a região e os sinais observados. A equipe poderá orientar os próximos passos e confirmar o escopo, o prazo e o orçamento conforme a solicitação.
                </p>

                <FAQ
                  title="Dúvidas sobre manutenção elétrica"
                  items={[
                    {
                      question: 'Quais serviços elétricos podem ser avaliados?',
                      answer: 'A solicitação pode envolver quadros de distribuição, disjuntores, tomadas, iluminação, aterramento, SPDA, adequações e manutenção preventiva ou corretiva. O escopo depende das informações do imóvel e da avaliação necessária.',
                    },
                    {
                      question: 'A CNSOUSATEC atende residências, comércios e condomínios?',
                      answer: 'Sim. A solicitação pode ser avaliada para residências, lojas, empresas, condomínios e prédios comerciais em Brasília, nas Regiões Administrativas do Distrito Federal e em Águas Lindas de Goiás.',
                    },
                    {
                      question: 'O que devo informar para solicitar uma avaliação elétrica?',
                      answer: 'Informe a cidade ou região, o tipo de imóvel, o circuito ou equipamento afetado e os sinais observados. Em situações de risco, desligue a energia apenas se isso puder ser feito com segurança e aguarde orientação profissional.',
                    },
                    {
                      question: 'O orçamento é informado antes do atendimento?',
                      answer: 'A equipe avalia as informações iniciais e confirma a disponibilidade. O escopo, os materiais, o prazo e o orçamento dependem do diagnóstico de cada solicitação.',
                    },
                  ]}
                />

                <nav aria-label="Serviços relacionados de manutenção" className="mt-14 border-t border-gray-200 dark:border-gray-700 pt-8">
                  <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Veja também</h2>
                  <ul className="grid sm:grid-cols-2 gap-3">
                    <li><Link href="/servicos/manutencao-hidraulica" className="text-blue-700 dark:text-blue-300 underline underline-offset-4">Manutenção hidráulica</Link></li>
                    <li><Link href="/servicos/manutencao-eletronica" className="text-blue-700 dark:text-blue-300 underline underline-offset-4">Manutenção eletrônica</Link></li>
                    <li><Link href="/servicos/encanador" className="text-blue-700 dark:text-blue-300 underline underline-offset-4">Encanador</Link></li>
                    <li><Link href="/servicos/manutencao-hidraulica-predial" className="text-blue-700 dark:text-blue-300 underline underline-offset-4">Manutenção predial</Link></li>
                  </ul>
                </nav>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-blue-600 dark:bg-blue-900 text-white py-16 transition-colors duration-300">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Precisa de Manutenção Elétrica?
              </h2>
              <p className="text-xl mb-8 text-blue-100">
                Entre em contato agora e receba um orçamento personalizado
              </p>
              <UrgentMaintenanceCta />
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
