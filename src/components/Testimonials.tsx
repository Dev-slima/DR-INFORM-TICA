import { Star, Quote, BadgeCheck } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';
import AICard from '@/components/AICard';

type Testimonial = {
  name: string;
  role: string;
  initials: string;
  text: string;
};

const testimonials: Testimonial[] = [
  {
    name: 'Rafael Almeida',
    role: 'Designer',
    initials: 'RA',
    text:
      'Levei meu notebook travando e voltou rodando liso. Diagnóstico claro, preço justo e entregaram no prazo. Recomendo demais!',
  },
  {
    name: 'Mariana Costa',
    role: 'Estudante',
    initials: 'MC',
    text:
      'Fizeram a troca de SSD e memória RAM no meu PC e a diferença foi absurda. Atendimento super atencioso e transparente.',
  },
  {
    name: 'Carlos Mendes',
    role: 'Autônomo',
    initials: 'CM',
    text:
      'Meu desktop não ligava mais e achei que tinha perdido tudo. Recuperaram meus arquivos e fizeram a formatação. Salvaram minha rotina profissional.',
  },
  {
    name: 'Juliana Reis',
    role: 'Advogada',
    initials: 'JR',
    text:
      'Atendimento rápido e honesto. Explicaram tudo o que precisava ser feito antes de cobrar qualquer coisa. Virei cliente fiel da D&R.',
  },
  {
    name: 'Pedro Henrique',
    role: 'Empreendedor',
    initials: 'PH',
    text:
      'Configuraram a rede do escritório e criaram nossa landing page com integração ao WhatsApp. Tudo funcionando rápido e sem dor de cabeça.',
  },
  {
    name: 'João Oliveira',
    role: 'Comerciante',
    initials: 'JO',
    text:
      'Precisava de urgência no computador da loja e resolveram no mesmo dia. Profissionais de verdade, com garantia do serviço.',
  },
];

function Card({ t, index }: { t: Testimonial; index: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} h-full`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <AICard className="group h-full overflow-hidden rounded-2xl glass-card p-6 hover:border-neon-cyan/30">
        <figure className="relative z-10 flex h-full flex-col">
          <Quote className="absolute top-0 right-0 h-9 w-9 text-graphite-700/80 transition-colors duration-500 group-hover:text-neon-cyan/25" />
          <div className="flex items-center gap-1 text-neon-green" aria-label="Avaliação 5 de 5 estrelas">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" />
            ))}
          </div>
          <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-graphite-200">
            &ldquo;{t.text}&rdquo;
          </blockquote>
          <figcaption className="mt-5 flex items-center gap-3 border-t border-graphite-800/80 pt-4">
            <span
              aria-hidden="true"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-navy-700/90 to-graphite-800 font-display text-xs font-bold tracking-wider text-neon-cyan ring-1 ring-neon-cyan/30"
            >
              {t.initials}
            </span>
            <div className="min-w-0">
              <p className="flex items-center gap-1.5 text-sm font-bold text-white">
                <span className="truncate">{t.name}</span>
                <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-neon-cyan" aria-hidden="true" />
              </p>
              <p className="text-xs text-graphite-400">{t.role}</p>
            </div>
          </figcaption>
        </figure>
      </AICard>
    </div>
  );
}

export default function Testimonials() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <section id="depoimentos" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute top-0 right-0 h-80 w-80 rounded-full bg-neon-green/5 blur-[140px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`reveal ${visible ? 'is-visible' : ''} max-w-2xl mx-auto text-center`}
        >
          <span className="text-sm font-semibold uppercase tracking-widest text-neon-cyan">
            Depoimentos
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
            Quem confiou,{' '}
            <span className="text-gradient">recomenda</span>
          </h2>
          <p className="mt-4 text-lg text-graphite-300">
            A satisfação de quem já contou com a D&amp;R Informática é o nosso melhor cartão de visitas.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Card key={t.name} t={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
