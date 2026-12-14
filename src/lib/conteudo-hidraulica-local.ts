export type HydraulicLocalService = 'encanador' | 'manutencao-hidraulica';

export interface LocalHydraulicFaq {
  question: string;
  answer: string;
}

export interface LocalHydraulicContent {
  service: HydraulicLocalService;
  regionKey: 'taguatinga' | 'guara' | 'aguas-claras' | 'plano-piloto';
  regionName: string;
  uf: 'DF';
  slug: string;
  path: string;
  title: string;
  description: string;
  intro: string;
  nearbyAreas: string[];
  propertyTypes: string[];
  commonProblems: string[];
  contactGuidance: string;
  serviceScope: string;
  faq: LocalHydraulicFaq[];
  whatsappMessage: string;
}

interface RegionProfile {
  regionKey: LocalHydraulicContent['regionKey'];
  regionName: string;
  uf: 'DF';
  nearbyAreas: string[];
  propertyTypes: string[];
  locationPrompt: string;
}

const regionProfiles: Record<RegionProfile['regionKey'], RegionProfile> = {
  taguatinga: {
    regionKey: 'taguatinga',
    regionName: 'Taguatinga - DF',
    uf: 'DF',
    nearbyAreas: ['Taguatinga Centro', 'Taguatinga Norte', 'Taguatinga Sul'],
    propertyTypes: ['casas', 'apartamentos', 'comércios', 'condomínios'],
    locationPrompt: 'Informe se o imóvel fica em Taguatinga Centro, Taguatinga Norte ou Taguatinga Sul, além do setor ou endereço aproximado.',
  },
  guara: {
    regionKey: 'guara',
    regionName: 'Guará - DF',
    uf: 'DF',
    nearbyAreas: ['Guará I', 'Guará II', 'QE', 'QI'],
    propertyTypes: ['casas', 'apartamentos', 'comércios', 'condomínios'],
    locationPrompt: 'Informe se o imóvel fica no Guará I, Guará II, QE ou QI, além do conjunto ou endereço aproximado.',
  },
  'aguas-claras': {
    regionKey: 'aguas-claras',
    regionName: 'Águas Claras - DF',
    uf: 'DF',
    nearbyAreas: ['Águas Claras Sul', 'Águas Claras Norte', 'Arniqueiras'],
    propertyTypes: ['apartamentos', 'condomínios', 'salas comerciais', 'lojas'],
    locationPrompt: 'Informe se o imóvel fica em Águas Claras Sul, Águas Claras Norte ou Arniqueiras, além da quadra, rua ou endereço aproximado.',
  },
  'plano-piloto': {
    regionKey: 'plano-piloto',
    regionName: 'Plano Piloto - DF',
    uf: 'DF',
    nearbyAreas: ['Asa Sul', 'Asa Norte', 'Noroeste', 'Sudoeste'],
    propertyTypes: ['apartamentos', 'salas comerciais', 'consultórios', 'condomínios'],
    locationPrompt: 'Informe se o imóvel fica na Asa Sul, Asa Norte, Noroeste ou Sudoeste, além da quadra, bloco ou endereço aproximado.',
  },
};

const encanadorByRegion: Record<RegionProfile['regionKey'], Omit<LocalHydraulicContent, 'service' | 'regionKey' | 'regionName' | 'uf' | 'slug' | 'path' | 'title' | 'description' | 'nearbyAreas' | 'propertyTypes' | 'whatsappMessage'>> = {
  taguatinga: {
    intro: 'A CNSOUSATEC recebe solicitações de encanador em Taguatinga para avaliação de vazamentos, registros, torneiras, sifões, descargas e outros reparos hidráulicos em imóveis residenciais e comerciais. A disponibilidade e o escopo são confirmados conforme as informações do chamado.',
    commonProblems: [
      'Vazamentos em banheiros, cozinhas e áreas de serviço',
      'Registros, torneiras, sifões e descargas com defeito',
      'Baixa pressão ou alteração no abastecimento de um ponto',
      'Umidade próxima a paredes, pisos e áreas molhadas',
    ],
    contactGuidance: 'Envie a região, o tipo de imóvel, o ambiente afetado e os sinais observados. Se o imóvel estiver em Taguatinga Centro, Norte ou Sul, informe também o setor ou ponto de referência.',
    serviceScope: 'O atendimento pode envolver orientação inicial, diagnóstico do problema e reparo de componentes hidráulicos, sempre conforme a avaliação e a disponibilidade confirmadas pela equipe.',
    faq: [
      { question: 'O encanador atende Taguatinga Centro, Norte e Sul?', answer: 'A solicitação pode ser avaliada para Taguatinga Centro, Taguatinga Norte e Taguatinga Sul. Informe o setor e o tipo de imóvel para confirmar a possibilidade de atendimento.' },
      { question: 'Posso pedir orientação para um vazamento em apartamento?', answer: 'Sim. Informe em qual ambiente está o vazamento, se há água ativa e se outros pontos do apartamento foram afetados. Fotos podem ajudar na triagem quando for seguro enviá-las.' },
      { question: 'O reparo é confirmado antes da visita?', answer: 'A equipe analisa as informações enviadas e confirma a disponibilidade. O escopo, os materiais, o prazo e o orçamento dependem do diagnóstico.' },
    ],
  },
  guara: {
    intro: 'A CNSOUSATEC recebe solicitações de encanador no Guará para avaliação de vazamentos, baixa pressão, registros, torneiras, sifões, descargas e reparos em pontos de consumo. O atendimento é analisado conforme o imóvel, o problema informado e a disponibilidade da equipe.',
    commonProblems: [
      'Vazamentos em cozinhas, banheiros e áreas de serviço',
      'Falhas em registros, torneiras, sifões e válvulas',
      'Baixa pressão ou retorno de água em pontos do imóvel',
      'Reparos hidráulicos em casas, apartamentos e lojas',
    ],
    contactGuidance: 'Informe se o imóvel está no Guará I, Guará II, QE ou QI, além do ambiente afetado e dos sinais do problema. Não desmonte instalações pressurizadas antes de receber orientação.',
    serviceScope: 'O serviço pode incluir triagem, orientação sobre o próximo passo e avaliação de reparos hidráulicos pontuais, com condições confirmadas para cada solicitação.',
    faq: [
      { question: 'O atendimento pode ser solicitado para Guará I, Guará II, QE e QI?', answer: 'Sim, a solicitação pode ser analisada para essas regiões do Guará. Informe a localização aproximada e o tipo de imóvel para confirmar a disponibilidade.' },
      { question: 'Vocês avaliam problema de baixa pressão?', answer: 'A baixa pressão pode ser informada no primeiro contato. Descreva quais pontos são afetados, quando o problema começou e se ele ocorre em determinados horários.' },
      { question: 'Preciso enviar fotos?', answer: 'Fotos não são obrigatórias, mas podem ajudar na triagem quando o envio for seguro e não expuser pessoas, documentos ou dados pessoais.' },
    ],
  },
  'aguas-claras': {
    intro: 'A CNSOUSATEC recebe solicitações de encanador em Águas Claras para avaliação de vazamentos, registros, torneiras, descargas, sifões e problemas hidráulicos em apartamentos, condomínios e imóveis comerciais. A equipe confirma a disponibilidade conforme o chamado.',
    commonProblems: [
      'Vazamentos em banheiros, cozinhas e áreas de serviço de apartamentos',
      'Registros, torneiras, sifões e descargas com funcionamento irregular',
      'Baixa pressão, retorno de água ou escoamento anormal',
      'Reparos em pontos hidráulicos de lojas, salas e áreas comuns',
    ],
    contactGuidance: 'Informe se o imóvel fica em Águas Claras Sul, Águas Claras Norte ou Arniqueiras. Em condomínios, indique a torre, o apartamento ou a área comum afetada, sem enviar dados pessoais desnecessários.',
    serviceScope: 'O atendimento pode envolver orientação inicial e avaliação de reparos hidráulicos em pontos de consumo, com escopo, materiais e orçamento definidos conforme o diagnóstico.',
    faq: [
      { question: 'O encanador avalia problemas em apartamentos de Águas Claras?', answer: 'A solicitação pode ser avaliada para apartamentos e condomínios em Águas Claras Sul, Norte e Arniqueiras. Informe o ambiente afetado e a localização aproximada.' },
      { question: 'Como relatar um problema hidráulico em condomínio?', answer: 'Informe a torre ou área comum, o ponto afetado, os sinais observados e se há risco de dano ao imóvel. O responsável pelo condomínio pode acompanhar a solicitação quando necessário.' },
      { question: 'O que fazer quando há vazamento ativo?', answer: 'Se for seguro, feche o registro do ponto ou do imóvel e informe a situação pelo WhatsApp. Não mexa em componentes elétricos próximos à água.' },
    ],
  },
  'plano-piloto': {
    intro: 'A CNSOUSATEC recebe solicitações de encanador no Plano Piloto para avaliação de vazamentos, registros, torneiras, descargas, sifões e reparos hidráulicos em apartamentos, salas comerciais, consultórios e condomínios. A disponibilidade é confirmada conforme o chamado.',
    commonProblems: [
      'Vazamentos em apartamentos, banheiros, cozinhas e áreas de serviço',
      'Registros, torneiras, sifões e descargas que precisam de avaliação',
      'Baixa pressão, retorno de água ou falhas em pontos de consumo',
      'Reparos hidráulicos em salas, consultórios e áreas comuns',
    ],
    contactGuidance: 'Informe se o imóvel fica na Asa Sul, Asa Norte, Noroeste ou Sudoeste, além da quadra, bloco, sala ou ambiente afetado. Envie somente os dados necessários para a triagem.',
    serviceScope: 'O serviço pode incluir orientação inicial, avaliação do ponto hidráulico e reparos pontuais, sempre com escopo e disponibilidade confirmados antes do atendimento.',
    faq: [
      { question: 'O encanador atende Asa Sul e Asa Norte?', answer: 'A solicitação pode ser avaliada para Asa Sul, Asa Norte, Noroeste e Sudoeste. Informe a quadra ou o endereço aproximado para confirmar a possibilidade de atendimento.' },
      { question: 'É possível solicitar atendimento para sala comercial ou consultório?', answer: 'Sim, a solicitação pode ser analisada para salas comerciais, consultórios e condomínios. Informe o ponto afetado e se existe alguma restrição de acesso ao imóvel.' },
      { question: 'Como agilizar a triagem pelo WhatsApp?', answer: 'Informe a região, o tipo de imóvel, o ambiente, o problema observado e quando ele começou. Fotos podem ser enviadas quando for seguro e apropriado.' },
    ],
  },
};

const maintenanceByRegion: Record<RegionProfile['regionKey'], Omit<LocalHydraulicContent, 'service' | 'regionKey' | 'regionName' | 'uf' | 'slug' | 'path' | 'title' | 'description' | 'nearbyAreas' | 'propertyTypes' | 'whatsappMessage'>> = {
  taguatinga: {
    intro: 'A página de manutenção hidráulica em Taguatinga é voltada a solicitações para redes, tubulações, conexões, pontos de consumo e problemas recorrentes em casas, comércios e condomínios. O escopo é analisado conforme o imóvel e a disponibilidade da equipe.',
    commonProblems: [
      'Vazamentos recorrentes em banheiros, cozinhas e áreas comuns',
      'Baixa pressão, retorno de água ou falhas de abastecimento',
      'Tubulações, conexões e registros que precisam de avaliação',
      'Adequações hidráulicas durante reforma ou mudança de ambiente',
    ],
    contactGuidance: 'Informe se o imóvel fica em Taguatinga Centro, Norte ou Sul, o tipo de imóvel, a quantidade de pontos afetados e se o problema é recorrente. Para condomínios, indique a área comum ou unidade envolvida.',
    serviceScope: 'A manutenção pode envolver diagnóstico, reparos, substituição de componentes e adequações hidráulicas. Materiais, prazo, orçamento e etapas dependem da análise do caso.',
    faq: [
      { question: 'A manutenção hidráulica atende condomínios em Taguatinga?', answer: 'A solicitação pode ser avaliada para condomínios, casas e comércios de Taguatinga Centro, Norte e Sul. Informe a área afetada e o responsável pelo acompanhamento.' },
      { question: 'Vocês avaliam problemas hidráulicos recorrentes?', answer: 'Sim, descreva a frequência do problema, os pontos envolvidos e se já houve alguma intervenção. Essas informações ajudam a orientar a avaliação inicial.' },
      { question: 'É possível solicitar adequação durante uma reforma?', answer: 'A solicitação pode ser analisada para novos pontos, mudanças de ambiente e adequações de água ou esgoto, conforme o escopo e a disponibilidade.' },
    ],
  },
  guara: {
    intro: 'A página de manutenção hidráulica no Guará é voltada a avaliações de vazamentos, pressão, registros, tubulações, conexões e adequações em residências, lojas, empresas e condomínios. Cada solicitação depende da análise das informações e da disponibilidade da equipe.',
    commonProblems: [
      'Vazamentos aparentes ou sinais de umidade em áreas molhadas',
      'Baixa pressão, retorno de água e falhas em pontos de consumo',
      'Tubulações, conexões e registros com desgaste ou alteração',
      'Adequações hidráulicas em reformas e mudanças de layout',
    ],
    contactGuidance: 'Informe se o imóvel fica no Guará I, Guará II, QE ou QI, o tipo de instalação e quais pontos estão afetados. Se o problema envolver água e eletricidade, priorize a segurança antes de enviar a solicitação.',
    serviceScope: 'O atendimento pode envolver diagnóstico, reparo e adequação de instalações hidráulicas. A necessidade de visita, o escopo e o orçamento são confirmados caso a caso.',
    faq: [
      { question: 'A manutenção pode ser solicitada para casas e condomínios do Guará?', answer: 'Sim, a solicitação pode ser avaliada para Guará I, Guará II, QE e QI, em casas, apartamentos, lojas e condomínios, conforme a disponibilidade.' },
      { question: 'Como informar um problema que aparece de forma intermitente?', answer: 'Descreva quando ele ocorre, quais pontos são afetados e se existe relação com o uso de água ou determinado horário. Esse histórico ajuda na triagem.' },
      { question: 'A equipe avalia tubulações e conexões?', answer: 'A solicitação pode envolver tubulações, conexões, registros e pontos de consumo. O escopo final depende das informações e da avaliação necessária.' },
    ],
  },
  'aguas-claras': {
    intro: 'A página de manutenção hidráulica em Águas Claras é voltada a problemas em redes, tubulações, conexões, registros e pontos de consumo de apartamentos, condomínios e imóveis comerciais. A equipe avalia o chamado e confirma a disponibilidade.',
    commonProblems: [
      'Vazamentos recorrentes em apartamentos e áreas comuns',
      'Baixa pressão, retorno de água e falhas no abastecimento',
      'Tubulações, conexões, registros e pontos de consumo para reparar',
      'Adequações hidráulicas em reformas de apartamentos e lojas',
    ],
    contactGuidance: 'Informe se o imóvel fica em Águas Claras Sul, Águas Claras Norte ou Arniqueiras, o tipo de imóvel e se o ponto afetado está dentro da unidade ou em uma área comum. Em condomínios, combine o acesso com o responsável local.',
    serviceScope: 'A manutenção pode incluir investigação do sintoma, reparos, troca de componentes e adequações. O escopo, os materiais, o prazo e o orçamento dependem do diagnóstico.',
    faq: [
      { question: 'A manutenção hidráulica atende áreas comuns de condomínios em Águas Claras?', answer: 'A solicitação pode ser avaliada para áreas comuns e unidades de condomínios em Águas Claras Sul, Norte e Arniqueiras. Informe a área afetada e o responsável pelo chamado.' },
      { question: 'É possível avaliar baixa pressão em apartamento?', answer: 'Sim, informe quais pontos apresentam baixa pressão, se o problema ocorre em toda a unidade e quando foi percebido. A equipe confirma os próximos passos.' },
      { question: 'O que enviar antes de solicitar uma avaliação?', answer: 'Envie a região, o tipo de imóvel, o ambiente ou área afetada, os sinais observados e, quando for seguro, fotos do ponto hidráulico.' },
    ],
  },
  'plano-piloto': {
    intro: 'A página de manutenção hidráulica no Plano Piloto é voltada a redes, tubulações, conexões, registros e adequações em apartamentos, salas comerciais, consultórios e condomínios. A solicitação é analisada conforme o imóvel e a disponibilidade da equipe.',
    commonProblems: [
      'Vazamentos recorrentes em apartamentos, salas e áreas comuns',
      'Baixa pressão, retorno de água e alterações no abastecimento',
      'Tubulações, conexões, registros e pontos de consumo para avaliar',
      'Adequações hidráulicas em reformas de salas e apartamentos',
    ],
    contactGuidance: 'Informe se o imóvel fica na Asa Sul, Asa Norte, Noroeste ou Sudoeste, o tipo de instalação e o ambiente afetado. Para edifícios, indique se o chamado é da unidade ou da área comum.',
    serviceScope: 'O serviço pode envolver diagnóstico, manutenção, substituição de componentes e adequações hidráulicas. A equipe confirma o escopo e as condições após analisar o chamado.',
    faq: [
      { question: 'A manutenção hidráulica pode ser solicitada para Asa Sul e Asa Norte?', answer: 'A solicitação pode ser avaliada para Asa Sul, Asa Norte, Noroeste e Sudoeste, em apartamentos, salas comerciais, consultórios e condomínios.' },
      { question: 'Vocês avaliam redes hidráulicas de edifícios?', answer: 'A solicitação pode envolver áreas comuns, unidades e pontos da rede hidráulica. Informe o local do problema e o responsável pelo acompanhamento.' },
      { question: 'Como relatar uma adequação hidráulica em reforma?', answer: 'Informe a região, o tipo de imóvel, os pontos que serão criados ou alterados e, se possível, envie fotos, medidas ou uma planta do ambiente.' },
    ],
  },
};

function buildLocalContent(
  service: HydraulicLocalService,
  region: RegionProfile,
): LocalHydraulicContent {
  const serviceContent = service === 'encanador'
    ? encanadorByRegion[region.regionKey]
    : maintenanceByRegion[region.regionKey];
  const serviceLabel = service === 'encanador' ? 'Encanador' : 'Manutenção hidráulica';
  const slug = `${service}-${region.regionKey}`;
  const canonicalRegionSlug: Record<RegionProfile['regionKey'], string> = {
    taguatinga: 'taguatinga-centro',
    guara: 'guara',
    'aguas-claras': 'aguas-claras-sul',
    'plano-piloto': 'plano-piloto',
  };
  const path = `/local/${service}-${canonicalRegionSlug[region.regionKey]}`;

  return {
    service,
    regionKey: region.regionKey,
    regionName: region.regionName,
    uf: region.uf,
    slug,
    path,
    title: `${serviceLabel} em ${region.regionName} | CNSOUSATEC`,
    description: service === 'encanador'
      ? `${serviceLabel} em ${region.regionName} para vazamentos, registros, torneiras e reparos hidráulicos. Informe a região e solicite orientação.`
      : `${serviceLabel} em ${region.regionName} para vazamentos, pressão, tubulações e adequações. Informe o imóvel e solicite uma avaliação.`,
    nearbyAreas: region.nearbyAreas,
    propertyTypes: region.propertyTypes,
    ...serviceContent,
    whatsappMessage: service === 'encanador'
      ? `Olá! Preciso de um encanador em ${region.regionName}. Minha região ou setor é: ____. O problema é: ____. Gostaria de verificar a disponibilidade e solicitar orientação.`
      : `Olá! Preciso de manutenção hidráulica em ${region.regionName}. Minha região ou setor é: ____. O imóvel é: ____. O problema ou serviço é: ____. Gostaria de verificar a disponibilidade e solicitar orientação.`,
  };
}

export const paginasHidraulicaLocais: LocalHydraulicContent[] = Object.values(regionProfiles).flatMap((region) => [
  buildLocalContent('encanador', region),
  buildLocalContent('manutencao-hidraulica', region),
]);

export const conteudoHidraulicaLocal = paginasHidraulicaLocais.reduce<Record<string, LocalHydraulicContent>>(
  (pages, page) => {
    pages[page.slug] = page;
    return pages;
  },
  {},
);

export function getConteudoHidraulicaLocal(slug: string) {
  return conteudoHidraulicaLocal[slug];
}
