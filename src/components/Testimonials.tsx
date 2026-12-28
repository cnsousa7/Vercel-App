import { Star, Quote } from 'lucide-react';

interface TestimonialProps {
  uf?: 'DF' | 'GO';
}

const testimonialsData = {
  DF: [
    {
      name: "Ricardo Menezes",
      role: "Síndico Profissional - Lago Sul",
      content: "A qualidade do serviço da Cnsousatec é impressionante. Em Brasília, onde as normas são rigorosas, eles entregam um serviço impecável e com total segurança.",
      rating: 5
    },
    {
      name: "Ana Paula Costa",
      role: "Proprietária de Comércio - Sudoeste",
      content: "Precisávamos de uma manutenção eletrônica sofisticada e eles foram os únicos que resolveram com precisão. Excelência em cada detalhe.",
      rating: 5
    },
    {
      name: "Juliana Alves",
      role: "Administradora - Águas Claras",
      content: "Atendimento rápido, equipe educada e um resultado muito bem explicado. A manutenção foi feita com cuidado e sem interromper nossa rotina.",
      rating: 5
    },
    {
      name: "Carlos Henrique",
      role: "Empresário - Plano Piloto",
      content: "Solicitei uma avaliação elétrica para a empresa e recebi uma solução clara, segura e com excelente prazo. Recomendo a Cnsousatec.",
      rating: 5
    }
  ],
  GO: [
    {
      name: "João Batista",
      role: "Comerciante - Águas Lindas",
      content: "O melhor preço da região com um serviço muito rápido. Resolveram meu problema elétrico no mesmo dia e com um valor super justo.",
      rating: 5
    },
    {
      name: "Maria Eduarda",
      role: "Residente - Jardim Brasília",
      content: "Excelente custo-benefício! Agilidade no atendimento e preço que cabe no bolso. Recomendo para quem busca economia sem perder a qualidade.",
      rating: 5
    },
    {
      name: "Fernanda Lima",
      role: "Comerciante - Jardim Brasília",
      content: "Resolveram o problema no mesmo dia e deixaram tudo organizado. O orçamento foi transparente desde o primeiro contato.",
      rating: 5
    },
    {
      name: "Marcos Oliveira",
      role: "Morador - Águas Lindas de Goiás",
      content: "Equipe muito atenciosa e eficiente. Tive suporte do início ao fim e fiquei satisfeito com a qualidade do serviço.",
      rating: 5
    }
  ]
};

export default function Testimonials({ uf = 'DF' }: TestimonialProps) {
  const currentTestimonials = testimonialsData[uf];
  const emphasisText = uf === 'DF'
    ? "Excelência e Qualidade Superior"
    : "Agilidade e o Melhor Custo-Benefício da Região";

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-800/50 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
            O que nossos clientes dizem
          </h2>
          <p className="text-blue-600 dark:text-blue-400 font-semibold text-lg">
            {emphasisText}
          </p>
        </div>

        <div
          className="cns-testimonials-viewport max-w-5xl mx-auto"
          aria-label="Depoimentos de clientes"
        >
          <div className="cns-testimonials-horizontal-track">
            {[...currentTestimonials, ...currentTestimonials].map((testimonial, index) => (
              <article
                key={`${testimonial.name}-${index}`}
                className="cns-testimonial-card"
                aria-hidden={index >= currentTestimonials.length}
              >
                <Quote className="absolute top-4 right-4 w-10 h-10 text-blue-200/40 dark:text-cyan-200/20" aria-hidden="true" />

                <div className="flex mb-4" aria-label={`${testimonial.rating} de 5 estrelas`}>
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" aria-hidden="true" />
                  ))}
                </div>

                <p className="text-slate-700 dark:text-slate-200 text-lg mb-6 italic leading-relaxed">
                  &quot;{testimonial.content}&quot;
                </p>

                <div>
                  <p className="font-bold text-slate-900 dark:text-white text-lg">
                    {testimonial.name}
                  </p>
                  <p className="text-slate-500 dark:text-slate-300">
                    {testimonial.role}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
