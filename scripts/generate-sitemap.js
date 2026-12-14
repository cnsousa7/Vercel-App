/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = require('path');

const baseUrl = 'https://www.cnsousatec.com.br';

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
  '/local/encanador-taguatinga',
  '/local/encanador-guara',
  '/local/encanador-aguas-claras',
  '/local/encanador-plano-piloto',
  '/local/manutencao-hidraulica-taguatinga-centro',
  '/local/manutencao-hidraulica-guara',
  '/local/manutencao-hidraulica-aguas-claras-sul',
  '/local/manutencao-hidraulica-plano-piloto',
];

const allUrls = [...new Set([...staticUrls, ...priorityLocalUrls])];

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
console.log(`📍 URLs locais prioritárias processadas: ${priorityLocalUrls.length}`);
