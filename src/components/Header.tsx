import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useTheme } from 'next-themes';
import { Moon, Sun, Menu, X, ChevronDown, Phone } from 'lucide-react';
import { getGeneralWhatsAppUrl } from './cro/whatsapp';
import { trackWhatsAppClick } from '../lib/analytics';
import { PhoneCta } from './cro/PhoneCta';

export default function Header() {
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    // Necessário para evitar divergência de hidratação do next-themes.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    const resolvedTheme = theme === 'system' ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : theme;
    const newTheme = resolvedTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  };

  const whatsappUrl = getGeneralWhatsAppUrl();

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5">
      <nav className="cns-glass-strong container mx-auto rounded-2xl px-3 py-3 shadow-lg shadow-slate-950/10 sm:px-5">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group flex min-w-0 items-center gap-3" aria-label="CNSOUSATEC - página inicial">
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-cyan-300/60 bg-slate-950 shadow-md shadow-cyan-500/20 transition-transform duration-200 group-hover:scale-105 sm:h-14 sm:w-14">
              <Image
                src="/CNSOUSATEC-mark.webp"
                alt="Logo da CNSOUSATEC"
                width={56}
                height={56}
                sizes="56px"
                className="object-cover"
              />
            </div>
            <span className="truncate text-xl font-black tracking-tight text-slate-900 dark:text-white sm:text-2xl">
              CNSOUSATEC
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden items-center gap-6 md:flex">
            <Link href="/" className="cns-nav-link text-gray-700 dark:text-gray-300">
              Início
            </Link>

            <div className="relative">
                <button
                  onClick={() => setServicesOpen(!servicesOpen)}
                  aria-expanded={servicesOpen}
                  aria-controls="desktop-services-menu"
                  aria-haspopup="true"
                  className="cns-nav-link flex items-center gap-1 text-gray-700 dark:text-gray-300"
                >
                Serviços <ChevronDown className="w-4 h-4" />
              </button>
              {servicesOpen && (
                <div id="desktop-services-menu" className="cns-glass-strong absolute left-0 top-full z-50 mt-3 w-64 rounded-xl border border-white/30 py-2 shadow-xl dark:border-white/10">
                  <Link href="/servicos/manutencao-eletrica" className="block px-4 py-2 text-gray-700 transition-colors hover:bg-cyan-50 dark:text-gray-300 dark:hover:bg-white/10" onClick={() => setServicesOpen(false)}>
                    Manutenção Elétrica
                  </Link>
                  <Link href="/servicos/manutencao-hidraulica" className="block px-4 py-2 text-gray-700 transition-colors hover:bg-cyan-50 dark:text-gray-300 dark:hover:bg-white/10" onClick={() => setServicesOpen(false)}>
                    Manutenção Hidráulica
                  </Link>
                  <Link href="/servicos/encanador" className="block px-4 py-2 text-gray-700 transition-colors hover:bg-cyan-50 dark:text-gray-300 dark:hover:bg-white/10" onClick={() => setServicesOpen(false)}>
                    Encanador
                  </Link>
                  <Link href="/servicos/caca-vazamentos" className="block px-4 py-2 text-gray-700 transition-colors hover:bg-cyan-50 dark:text-gray-300 dark:hover:bg-white/10" onClick={() => setServicesOpen(false)}>
                    Caça-vazamentos
                  </Link>
                  <Link href="/servicos/desentupimento" className="block px-4 py-2 text-gray-700 transition-colors hover:bg-cyan-50 dark:text-gray-300 dark:hover:bg-white/10" onClick={() => setServicesOpen(false)}>
                    Desentupimento
                  </Link>
                  <Link href="/servicos/instalacao-hidraulica" className="block px-4 py-2 text-gray-700 transition-colors hover:bg-cyan-50 dark:text-gray-300 dark:hover:bg-white/10" onClick={() => setServicesOpen(false)}>
                    Instalação hidráulica
                  </Link>
                  <Link href="/servicos/manutencao-hidraulica-predial" className="block px-4 py-2 text-gray-700 transition-colors hover:bg-cyan-50 dark:text-gray-300 dark:hover:bg-white/10" onClick={() => setServicesOpen(false)}>
                    Manutenção predial
                  </Link>
                  <Link href="/servicos/manutencao-eletronica" className="block px-4 py-2 text-gray-700 transition-colors hover:bg-cyan-50 dark:text-gray-300 dark:hover:bg-white/10" onClick={() => setServicesOpen(false)}>
                    Manutenção Eletrônica
                  </Link>
                </div>
              )}
            </div>

            <Link href="/#contato" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">
              Contato
            </Link>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="cns-icon-button"
              aria-label="Alternar modo escuro"
            >
              {!mounted ? (
                <div className="w-5 h-5" />
              ) : theme === 'dark' ? (
                <Sun className="w-5 h-5 text-yellow-500" />
              ) : (
                <Moon className="w-5 h-5 text-gray-700" />
              )}
            </button>

            <PhoneCta
              service="global"
              placement="header_desktop"
              label="Telefone do cabeçalho desktop"
              className="cns-secondary-button flex items-center gap-2"
            >
              <Phone className="w-4 h-4" /> (61) 99274-3428
            </PhoneCta>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick({ placement: 'header_desktop', label: 'Orçamento' })}
              className="cns-primary-button px-5 py-2.5"
            >
              Orçamento
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="cns-icon-button"
              aria-label="Alternar modo escuro"
            >
              {!mounted ? (
                <div className="w-5 h-5" />
              ) : theme === 'dark' ? (
                <Sun className="w-5 h-5 text-yellow-500" />
              ) : (
                <Moon className="w-5 h-5 text-gray-700" />
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              className="cns-icon-button text-gray-700 dark:text-gray-300"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div id="mobile-navigation" className="cns-mobile-menu mt-3 space-y-2 border-t border-slate-200/70 pt-4 dark:border-white/10 md:hidden">
            <Link href="/" className="cns-mobile-link" onClick={() => setMobileMenuOpen(false)}>
              Início
            </Link>
            <Link href="/servicos/manutencao-eletrica" className="cns-mobile-link" onClick={() => setMobileMenuOpen(false)}>
              Manutenção Elétrica
            </Link>
            <Link href="/servicos/manutencao-hidraulica" className="cns-mobile-link" onClick={() => setMobileMenuOpen(false)}>
              Manutenção Hidráulica
            </Link>
            <Link href="/servicos/encanador" className="cns-mobile-link" onClick={() => setMobileMenuOpen(false)}>
              Encanador
            </Link>
            <Link href="/servicos/caca-vazamentos" className="cns-mobile-link" onClick={() => setMobileMenuOpen(false)}>
              Caça-vazamentos
            </Link>
            <Link href="/servicos/desentupimento" className="cns-mobile-link" onClick={() => setMobileMenuOpen(false)}>
              Desentupimento
            </Link>
            <Link href="/servicos/instalacao-hidraulica" className="cns-mobile-link" onClick={() => setMobileMenuOpen(false)}>
              Instalação hidráulica
            </Link>
            <Link href="/servicos/manutencao-hidraulica-predial" className="cns-mobile-link" onClick={() => setMobileMenuOpen(false)}>
              Manutenção predial
            </Link>
            <Link href="/servicos/manutencao-eletronica" className="cns-mobile-link" onClick={() => setMobileMenuOpen(false)}>
              Manutenção Eletrônica
            </Link>
            <Link href="/#contato" className="cns-mobile-link" onClick={() => setMobileMenuOpen(false)}>
              Contato
            </Link>
            <PhoneCta
              service="global"
              placement="header_mobile"
              label="Ligar Agora"
              className="cns-secondary-button flex items-center justify-center gap-2 py-3 text-center"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Phone className="w-5 h-5" /> Ligar Agora
            </PhoneCta>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackWhatsAppClick({ placement: 'header_mobile', label: 'Orçamento WhatsApp' });
                setMobileMenuOpen(false);
              }}
              className="cns-primary-button block py-3 text-center"
            >
              Orçamento WhatsApp
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
