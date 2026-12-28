/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = require('path');

const baseUrl = 'https://www.cnsousatec.com.br';
const localitiesFile = path.join(__dirname, '../src/lib/localidades.ts');

const staticUrls = [
  '',
  '/servicos/manutencao-eletrica',
  '/servicos/manutencao-eletronica',
  '/servicos/manutencao-hidraulica',
  '/servicos/encanador',
  '/servicos/caca-vazamentos',
  '/servicos/desentupimento',
  '/servicos/instalacao-hidraulica',
  '/servicos/manutencao-hidraulica-predial',
];

const priorityLocalUrls = [
  '/local/encanador-taguatinga-centro',
  '/local/encanador-guara',
  '/local/encanador-aguas-claras-sul',
  '/local/encanador-plano-piloto',
  '/local/manutencao-hidraulica-taguatinga-centro',
  '/local/manutencao-hidraulica-guara',
  '/local/manutencao-hidraulica-aguas-claras-sul',
  '/local/manutencao-hidraulica-plano-piloto',
];

const regionalServiceKeys = [
  'manutencao-eletrica',
  'manutencao-hidraulica',
  'manutencao-eletronica',
];

const localitiesSource = fs.readFileSync(localitiesFile, 'utf8');
const localitySlugs = [...localitiesSource.matchAll(/nome: '[^']+', slug: '([^']+)'/g)]
  .map((match) => match[1]);
const generatedLocalUrls = regionalServiceKeys.flatMap((service) =>
  localitySlugs.map((locality) => `/local/${service}-${locality}`),
);

// Inclui todas as rotas locais geradas e as páginas prioritárias, sem duplicar URLs.
const allUrls = [...new Set([...staticUrls, ...generatedLocalUrls, ...priorityLocalUrls])];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls.map((url) => `  <url>\n    <loc>${baseUrl}${url}</loc>\n  </url>`).join('\n')}
</urlset>
`;

const publicDir = path.join(__dirname, '../public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemap);
console.log(`✅ Sitemap canônico gerado em public/sitemap.xml (${allUrls.length} URLs)`);
console.log(`📍 URLs locais geradas: ${generatedLocalUrls.length + priorityLocalUrls.length} (${allUrls.length - staticUrls.length} únicas)`);
