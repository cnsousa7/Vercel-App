import Link from 'next/link';
import { Phone, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';
import Image from 'next/image';

const regionalServiceGroups = [
  {
    title: 'Manutenção elétrica',
    links: [
      { name: 'Manutenção elétrica em Brasília', href: '/servicos/manutencao-eletrica' },
      { name: 'Serviços elétricos em Águas Lindas de Goiás', href: '/servicos/manutencao-eletrica' },
      { name: 'Instalações elétricas no Distrito Federal', href: '/servicos/manutencao-eletrica' },
    ],
  },
  {
    title: 'Manutenção hidráulica',
    links: [
      { name: 'Manutenção hidráulica em Brasília', href: '/servicos/manutencao-hidraulica' },
      { name: 'Encanador em Taguatinga', href: '/local/encanador-taguatinga' },
      { name: 'Encanador no Guará', href: '/local/encanador-guara' },
      { name: 'Encanador em Águas Claras', href: '/local/encanador-aguas-claras' },
      { name: 'Encanador no Plano Piloto', href: '/local/encanador-plano-piloto' },
      { name: 'Manutenção hidráulica em Águas Lindas de Goiás', href: '/servicos/manutencao-hidraulica' },
      { name: 'Caça-vazamentos', href: '/servicos/caca-vazamentos' },
      { name: 'Desentupimento', href: '/servicos/desentupimento' },
    ],
  },
  {
    title: 'Manutenção eletrônica',
    links: [
      { name: 'Manutenção eletrônica em Brasília', href: '/servicos/manutencao-eletronica' },
      { name: 'Manutenção eletrônica em Águas Lindas de Goiás', href: '/servicos/manutencao-eletronica' },
    ],
  },
  {
    title: 'Manutenção predial',
    links: [
      { name: 'Manutenção predial em Brasília', href: '/servicos/manutencao-hidraulica-predial' },
      { name: 'Manutenção predial no Distrito Federal', href: '/servicos/manutencao-hidraulica-predial' },
      { name: 'Manutenção predial em Águas Lindas de Goiás', href: '/servicos/manutencao-hidraulica-predial' },
    ],
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white border-t dark:border-gray-800">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Sobre */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="relative w-8 h-8 overflow-hidden rounded-full border border-blue-600">
                <Image
                  src="/CNSOUSATEC-mark.webp"
                  alt="Logo da Cnsousatec"
                  width={32}
                  height={32}
                  sizes="32px"
                  className="object-cover"
                />
              </div>
              <h3 className="text-xl font-bold">Cnsousatec</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Especialistas em manutenção elétrica, eletrônica e hidráulica no Distrito Federal.
            </p>
            <div className="flex gap-4">
              <a
                href="https://facebook.com/cnsousatec"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 dark:text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com/cnsousatec"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 dark:text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com/company/cnsousatec"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 dark:text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
            <div className="mt-6 max-w-[13rem] rounded-2xl border border-gray-200 bg-gray-50 p-3 dark:border-gray-700 dark:bg-gray-800">
              <a
                href="https://instagram.com/cnsousatec"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Acessar o Instagram da Cnsousatec pelo QR Code"
                className="block rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
              >
                <Image
                  src="/cnsousatec_qr.webp"
                  alt="QR Code para acessar o Instagram da Cnsousatec"
                  width={1782}
                  height={2048}
                  sizes="(max-width: 767px) 176px, 190px"
                  className="h-auto w-full rounded-lg"
                />
              </a>
              <p className="mt-3 text-sm font-semibold text-gray-800 dark:text-gray-100">
                Siga a Cnsousatec no Instagram
              </p>
              <p className="mt-1 text-xs leading-5 text-gray-600 dark:text-gray-400">
                Aponte a câmera do celular para o QR Code e acompanhe nossos serviços, dicas e novidades.
              </p>
              <a
                href="https://instagram.com/cnsousatec"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Seguir a Cnsousatec no Instagram"
                className="mt-3 inline-flex text-sm font-bold text-blue-700 underline decoration-2 underline-offset-2 hover:text-blue-900 dark:text-blue-300 dark:hover:text-blue-200"
              >
                Seguir no Instagram
              </a>
            </div>
          </div>

          {/* Serviços */}
          <div>
            <h3 className="text-xl font-bold mb-4">Serviços</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/servicos/manutencao-eletrica"
                  className="text-gray-600 dark:text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-white transition-colors"
                >
                  Manutenção Elétrica
                </Link>
              </li>
              <li>
                <Link
                  href="/servicos/manutencao-hidraulica"
                  className="text-gray-600 dark:text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-white transition-colors"
                >
                  Manutenção Hidráulica
                </Link>
              </li>
              <li><Link href="/servicos/encanador" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-white transition-colors">Encanador</Link></li>
              <li><Link href="/servicos/caca-vazamentos" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-white transition-colors">Caça-vazamentos</Link></li>
              <li><Link href="/servicos/desentupimento" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-white transition-colors">Desentupimento</Link></li>
              <li><Link href="/servicos/instalacao-hidraulica" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-white transition-colors">Instalação hidráulica</Link></li>
              <li><Link href="/servicos/manutencao-hidraulica-predial" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-white transition-colors">Manutenção predial</Link></li>
              <li>
                <Link
                  href="/servicos/manutencao-eletronica"
                  className="text-gray-600 dark:text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-white transition-colors"
                >
                  Manutenção Eletrônica
                </Link>
              </li>
            </ul>
          </div>

          {/* Links Úteis */}
          <div>
            <h3 className="text-xl font-bold mb-4">Links Úteis</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-600 dark:text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-white transition-colors">
                  Início
                </Link>
              </li>
              <li>
                <Link href="/#servicos" className="text-gray-600 dark:text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-white transition-colors">
                  Serviços
                </Link>
              </li>
              <li>
                <Link href="/#contato" className="text-gray-600 dark:text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-white transition-colors">
                  Contato
                </Link>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="text-xl font-bold mb-4">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-gray-600 dark:text-gray-400">
                <Phone className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span>(61) 99274-3428</span>
              </li>
              <li className="flex items-start gap-2 text-gray-600 dark:text-gray-400">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span>Brasília - DF</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Serviços por região, organizados por especialidade */}
        <div className="border-t border-gray-200 dark:border-gray-800 mt-12 pt-8">
          <div className="max-w-6xl mx-auto">
            <h3 className="text-xl font-bold mb-3 text-center">Serviços por região de atendimento</h3>
            <p className="text-center text-sm text-gray-600 dark:text-gray-400 mb-8">
              Encontre soluções em manutenção elétrica, hidráulica, eletrônica e predial em Brasília, nas regiões administrativas do Distrito Federal e em Águas Lindas de Goiás.
            </p>
            <nav aria-label="Serviços por região de atendimento">
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {regionalServiceGroups.map((group) => (
                  <div key={group.title}>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-3">{group.title}</h4>
                    <ul className="space-y-2 text-sm">
                      {group.links.map((link) => (
                        <li key={`${group.title}-${link.name}`}>
                          <Link href={link.href} className="text-blue-700 dark:text-blue-300 hover:underline">
                            {link.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </nav>
          </div>

          <p className="text-center text-xs text-gray-600 dark:text-gray-400 mt-10">
              Atendimento técnico em Brasília, nas Regiões Administrativas do Distrito Federal e em Águas Lindas de Goiás, conforme a disponibilidade da equipe.
          </p>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-800 mt-8 pt-8 text-center text-gray-600 dark:text-gray-400">
          <p>&copy; {currentYear} CNSOUSATEC ®. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
