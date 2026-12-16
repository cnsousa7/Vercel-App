import Link from 'next/link';
import {
  coberturaTerritorialResumo,
  localidadesAguasLindas,
  regioesAdministrativasDf,
} from '../lib/areas-atendimento';

const serviceLinks = [
  { href: '/servicos/manutencao-eletrica', label: 'Manutenção elétrica' },
  { href: '/servicos/manutencao-hidraulica', label: 'Manutenção hidráulica' },
  { href: '/servicos/manutencao-eletronica', label: 'Manutenção eletrônica' },
  { href: '/servicos/encanador', label: 'Encanador' },
];

export default function TerritorialCoverage() {
  return (
    <section id="areas-atendidas" className="py-16 bg-slate-50 dark:bg-gray-800/70">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-700 dark:text-blue-300">
              Cobertura territorial
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 text-gray-900 dark:text-white">
              Atendimento em Brasília, no Distrito Federal e em Águas Lindas de Goiás
            </h2>
            <p className="mt-4 text-lg text-gray-700 dark:text-gray-300">
              {coberturaTerritorialResumo}. Informe sua região no WhatsApp para confirmar a disponibilidade do serviço.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-5 mb-8">
            <details className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-5" open>
              <summary className="cursor-pointer text-xl font-bold text-gray-900 dark:text-white">
                35 Regiões Administrativas do DF
              </summary>
              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2 text-gray-700 dark:text-gray-300">
                {regioesAdministrativasDf.map((region) => (
                  <li key={region}>{region}</li>
                ))}
              </ul>
            </details>

            <details className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-5">
              <summary className="cursor-pointer text-xl font-bold text-gray-900 dark:text-white">
                Localidades de Águas Lindas de Goiás
              </summary>
              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2 text-gray-700 dark:text-gray-300">
                {localidadesAguasLindas.map((locality) => (
                  <li key={locality}>{locality}</li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
                A cobertura pode variar conforme o serviço, o imóvel e a disponibilidade operacional.
              </p>
            </details>
          </div>

          <nav aria-label="Serviços disponíveis por região" className="rounded-xl bg-blue-50 dark:bg-gray-900 border border-blue-100 dark:border-gray-700 p-5">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Escolha um serviço e informe sua região</h3>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {serviceLinks.map((service) => (
                <li key={service.href}>
                  <Link href={service.href} className="text-blue-700 dark:text-blue-300 underline underline-offset-4">
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}
