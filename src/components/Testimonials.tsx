import { Star, Quote } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

type Testimonial = {
  name: string;
  role: string;
  avatar: string;
  text: string;
};

const testimonials: Testimonial[] = [
  {
    name: 'Rafael Almeida',
    role: 'Designer',
    avatar:
      'https://images.pexels.com/photos/14950779/pexels-photo-14950779.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
    text:
      'Levei meu notebook travando e voltou rodando liso. Diagnóstico claro, preço justo e entregaram no prazo. Recomendo demais!',
  },
  {
    name: 'Mariana Costa',
    role: 'Estudante',
    avatar:
      'https://images.pexels.com/photos/3936894/pexels-photo-3936894.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
    text:
      'Fizeram a troca de SSD e memória RAM no meu PC e a diferença foi absurda. Atendimento super atencioso e transparente.',
  },
  {
    name: 'Carlos Mendes',
    role: 'Autônomo',
    avatar:
      'https://images.pexels.com/photos/35490803/pexels-photo-35490803.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
    text:
      'Meu desktop não ligava mais e achei que tinha perdido tudo. Recuperaram meus arquivos e fizeram a formatação. Salvaram minha vida profissional.',
  },
  {
    name: 'Juliana Reis',
    role: 'Advogada',
    avatar:
      'https://images.pexels.com/photos/16869444/pexels-photo-16869444.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
    text:
      'Atendimento rápido e honesto. Explicaram tudo o que precisava ser feito antes de cobrar qualquer coisa. Virei cliente fiel da D&R.',
  },
  {
    name: 'Pedro Henrique',
    role: 'Gamer',
    avatar:
      'https://images.pexels.com/photos/6102841/pexels-photo-6102841.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
    text:
      'Fizeram a limpeza e troca de pasta térmica no meu setup. Temperatura caiu bastante e os jogos pararam de dar crash. Top!',
  },
  {
    name: 'João Oliveira',
    role: 'Comerciante',
    avatar:
      'https://images.pexels.com/photos/35490806/pexels-photo-35490806.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
    text:
      'Precisava de urgência no computador da loja e resolveram no mesmo dia. Profissionais de verdade, com garantia do serviço.',
  },
];

function Card({ t, index }: { t: Testimonial; index: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''}`}
      style={{ transitionDelay: `${index * 90}ms` }}
    >
      <figure className="group relative h-full overflow-hidden rounded-2xl glass-card p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-neon-cyan/30">
        <Quote className="absolute top-5 right-5 h-10 w-10 text-graphite-700 transition-colors duration-500 group-hover:text-neon-cyan/20" />
        <div className="flex items-center gap-1 text-neon-green">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-current" />
          ))}
        </div>
        <blockquote className="mt-4 text-sm leading-relaxed text-graphite-200">
          "{t.text}"
        </blockquote>
        <figcaption className="mt-5 flex items-center gap-3 border-t border-graphite-800/80 pt-4">
          <img
            src={t.avatar}
            alt={t.name}
            loading="lazy"
            className="h-11 w-11 rounded-full object-cover ring-2 ring-neon-cyan/30"
          />
          <div>
            <p className="text-sm font-bold text-white">{t.name}</p>
            <p className="text-xs text-graphite-400">{t.role}</p>
          </div>
        </figcaption>
      </figure>
    </div>
  );
}

export default function Testimonials() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <section id="depoimentos" className="relative py-20 sm:py-28">
      <div className="absolute top-0 right-0 h-80 w-80 rounded-full bg-neon-green/5 blur-[140px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} max-w-2xl mx-auto text-center`}>
          <span className="text-sm font-semibold uppercase tracking-widest text-neon-cyan">
            Depoimentos
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
            Quem confiou,{' '}
            <span className="text-gradient">recomenda</span>
          </h2>
          <p className="mt-4 text-lg text-graphite-300">
            A satisfação de quem já passou pela D&R INFORMÁTICA é o nosso melhor cartão de visitas.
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
