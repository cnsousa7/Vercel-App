import { ChevronDown, HelpCircle } from 'lucide-react';
import { useState } from 'react';

export interface FAQItem {
  question: string;
  answer: string;
}

interface FAQProps {
  items: FAQItem[];
  title?: string;
  includeSchema?: boolean;
}

function safeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

export default function FAQ({ items, title = "Perguntas Frequentes", includeSchema = true }: FAQProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': items.map(item => ({
      '@type': 'Question',
      'name': item.question,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': item.answer
      }
    }))
  };

  return (
    <section className="cns-faq-section py-20 transition-colors duration-300">
      {includeSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
        />
      )}

      <div className="cns-faq-orb cns-faq-orb-one" aria-hidden="true" />
      <div className="cns-faq-orb cns-faq-orb-two" aria-hidden="true" />

      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <div className="text-center mb-12">
          <span className="cns-faq-eyebrow">
            <HelpCircle className="w-4 h-4" aria-hidden="true" />
            Tire suas dúvidas
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-5 text-gray-900 dark:text-white">
            {title}
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mt-4 max-w-2xl mx-auto">
            Informações claras para você escolher o próximo passo com segurança.
          </p>
        </div>

        <div className="space-y-4" role="list">
          {items.map((item, index) => {
            const isActive = activeIndex === index;

            return (
              <div
                key={index}
                role="listitem"
                className={`cns-faq-card ${isActive ? 'is-active' : ''}`}
              >
                <button
                  id={`faq-question-${index}`}
                  onClick={() => setActiveIndex(isActive ? null : index)}
                  aria-expanded={isActive}
                  aria-controls={`faq-answer-${index}`}
                  className="cns-faq-trigger"
                >
                  <span className="cns-faq-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <span className="font-semibold text-gray-900 dark:text-white text-left flex-1">
                    {item.question}
                  </span>
                  <span className="cns-faq-chevron" aria-hidden="true">
                    <ChevronDown className="w-5 h-5" />
                  </span>
                </button>

                {isActive && (
                  <div
                    id={`faq-answer-${index}`}
                    role="region"
                    aria-labelledby={`faq-question-${index}`}
                    className="cns-faq-answer"
                  >
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
