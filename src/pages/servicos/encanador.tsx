import HydraulicServiceLanding from '../../components/HydraulicServiceLanding';

export default function EncanadorPage() {
  return (
    <HydraulicServiceLanding
      title="Encanador em Brasília - DF | Guará e Taguatinga | CNSOUSATEC"
      description="Encanador em Brasília - DF, Guará, Taguatinga, Águas Claras, Plano Piloto, Asa Sul, Asa Norte e Octogonal para reparos hidráulicos."
      canonical="https://www.cnsousatec.com.br/servicos/encanador"
      heading="Encanador em Brasília - DF e regiões atendidas"
      intro="Orientação e atendimento para reparos hidráulicos em Brasília - DF, incluindo Guará, Taguatinga, Águas Claras, Plano Piloto, Asa Sul, Asa Norte e Octogonal, conforme a disponibilidade da equipe."
      services={[
        'Investigação de vazamentos aparentes e sinais de umidade',
        'Troca ou reparo de registros, torneiras, sifões e conexões',
        'Avaliação de baixa pressão, retorno de água e falhas de abastecimento',
        'Reparos e adequações em tubulações e instalações hidráulicas',
        'Manutenção hidráulica para imóveis residenciais, comerciais e condomínios',
        'Orientação inicial pelo WhatsApp antes de confirmar o atendimento',
      ]}
      guidanceTitle="Quando procurar um encanador"
      guidance={[
        'Um vazamento, mau cheiro, queda de pressão ou registro com defeito pode exigir uma avaliação antes que o problema cause mais danos. Ao entrar em contato, informe a região — como Guará, Taguatinga, Águas Claras, Plano Piloto, Asa Sul, Asa Norte ou Octogonal —, o ambiente afetado e os sinais observados.',
        'O atendimento pode envolver diagnóstico, orientação sobre o próximo passo e orçamento conforme o tipo de serviço. A disponibilidade, o escopo e o prazo devem ser confirmados diretamente com a equipe para cada solicitação.',
      ]}
      whatsappMessage="Olá! Preciso de um encanador em Brasília - DF. Minha região (Guará, Taguatinga, Águas Claras, Plano Piloto, Asa Sul, Asa Norte ou Octogonal) é: ____. O problema é: ____. Gostaria de verificar a disponibilidade e solicitar orientação."
      serviceKey="encanador"
      faqs={[
        { question: 'Em quais regiões de Brasília - DF o atendimento pode ser solicitado?', answer: 'A solicitação pode ser avaliada para Guará, Taguatinga, Águas Claras, Plano Piloto, Asa Sul, Asa Norte, Octogonal e outras regiões, conforme o tipo de imóvel e a disponibilidade da equipe. Informe sua localização no primeiro contato para confirmar a possibilidade de atendimento.' },
        { question: 'Que informações devo enviar?', answer: 'Informe o bairro, o ambiente afetado e os sinais do problema. Fotos podem ajudar na triagem quando for seguro enviá-las.' },
        { question: 'O orçamento é definido antes do atendimento?', answer: 'A equipe avalia as informações e confirma a disponibilidade. O escopo e o orçamento dependem do diagnóstico e devem ser confirmados para cada solicitação.' },
      ]}
    />
  );
}
