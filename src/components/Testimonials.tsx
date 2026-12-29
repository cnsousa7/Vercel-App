import { ExternalLink, Star, Quote } from 'lucide-react';

interface TestimonialProps {
  uf?: 'DF' | 'GO';
}

const googleReviews = [
  {
    name: 'Nathane Araujo',
    role: 'Avaliação pública no Google',
    content: 'Contratei os serviços da Cnsousatec para um serviço hidráulico e fiquei muito satisfeita com o resultado. Profissionais atenciosos, pontuais e comprometidos com a qualidade. O serviço foi realizado com eficiência, organização e excelente acabamento.',
    rating: 5,
  },
  {
    name: 'Antonia Oliveira',
    role: 'Avaliação pública no Google',
    content: 'Gostei muito do serviço prestado pela Cnsousatec. É difícil encontrar profissionais tão cuidadosos e honestos. Eles realizaram o serviço hidráulico com perfeição, deixaram tudo organizado e cumpriram o combinado.',
    rating: 5,
  },
];

const googleReviewsUrl = 'https://maps.app.goo.gl/Fb2ZEqK4GDkb72mn9';

export default function Testimonials({ uf = 'DF' }: TestimonialProps) {
  const currentTestimonials = uf === 'GO' ? googleReviews : googleReviews;
  const emphasisText = 'Experiências reais de clientes da Cnsousatec';

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-800/50 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="cns-google-reviews-badge">
            <span className="cns-google-g-mark" aria-hidden="true">G</span>
            Avaliações verificadas no Google
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-5 mb-4 text-gray-900 dark:text-white">
            O que nossos clientes dizem
          </h2>
          <p className="text-blue-600 dark:text-blue-400 font-semibold text-lg">
            {emphasisText}
          </p>
          <a
            href={googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cns-google-reviews-link mt-4"
          >
            Ver todas as avaliações no Google <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div
          className="cns-testimonials-viewport max-w-5xl mx-auto"
          role="region"
          aria-label="Avaliações reais de clientes no Google"
        >
          <div className="cns-testimonials-horizontal-track">
            {[...currentTestimonials, ...currentTestimonials].map((testimonial, index) => (
              <article
                key={`${testimonial.name}-${index}`}
                className="cns-testimonial-card"
                aria-hidden={index >= currentTestimonials.length}
              >
                <Quote className="absolute top-4 right-4 w-10 h-10 text-blue-200/40 dark:text-cyan-200/20" aria-hidden="true" />

                <div className="flex mb-4">
                  <span className="cns-sr-only">{testimonial.rating} de 5 estrelas no Google</span>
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
                  <p className="text-slate-500 dark:text-slate-300 flex items-center gap-2">
                    <span className="cns-google-mini-mark" aria-hidden="true">G</span>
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
