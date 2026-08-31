import { Zap, Eye, ShieldCheck, Clock, HeartHandshake, BadgeCheck } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';
import type { LucideIcon } from 'lucide-react';

type Differential = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const differentials: Differential[] = [
  {
    icon: Zap,
    title: 'Agilidade real',
    description:
      'Diagnóstico rápido e prazo de entrega cumprido. A maioria dos serviços sai no mesmo dia.',
  },
  {
    icon: Eye,
    title: 'Transparência no diagnóstico',
    description:
      'Você entende exatamente o que foi feito e o porquê. Sem surpresas na hora de pagar.',
  },
  {
    icon: ShieldCheck,
    title: 'Garantia dos serviços',
    description:
      'Tudo o que a gente faz tem garantia. Se o problema voltar, a gente resolve sem custo.',
  },
  {
    icon: Clock,
    title: 'Atendimento flexível',
    description:
      'Horários que cabem na sua rotina, com atendimento direto e sem fila de espera.',
  },
  {
    icon: HeartHandshake,
    title: 'Trato humano',
    description:
      'Linguagem simples, sem termos técnicos confusos. Você é cliente, não número.',
  },
  {
    icon: BadgeCheck,
    title: 'Peças de qualidade',
    description:
      'Usamos somente componentes confiáveis e recomendados para o seu equipamento.',
  },
];

function Card({ item, index }: { item: Differential; index: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''}`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div className="group h-full rounded-2xl glass-card p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-neon-cyan/30">
        <div className="inline-grid h-12 w-12 place-items-center rounded-xl bg-graphite-800/80 ring-1 ring-graphite-700 transition-all duration-500 group-hover:bg-navy-800 group-hover:ring-neon-cyan/40">
          <item.icon className="h-6 w-6 text-neon-cyan" strokeWidth={2} />
        </div>
        <h3 className="mt-4 font-display text-lg font-bold text-white">{item.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-graphite-300">{item.description}</p>
      </div>
    </div>
  );
}

export default function Differentials() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <section id="diferenciais" className="relative py-20 sm:py-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left intro */}
          <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} lg:col-span-5 lg:sticky lg:top-28`}>
            <span className="text-sm font-semibold uppercase tracking-widest text-neon-cyan">
              Sobre nós
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
              Por que confiar na{' '}
              <span className="text-gradient">D&amp;R INFORMÁTICA</span>
            </h2>
            <p className="mt-5 text-lg text-graphite-300 leading-relaxed">
              Somos uma assistência técnica que une conhecimento, honestidade e cuidado com
              cada equipamento. Nosso objetivo é simples: resolver o seu problema de verdade,
              com clareza total e garantia do serviço prestado.
            </p>
            <div className="mt-8 flex flex-wrap gap-6">
              <div>
                <p className="font-display text-3xl font-extrabold text-gradient">+3</p>
                <p className="text-sm text-graphite-400">anos de experiência</p>
              </div>
              <div>
                <p className="font-display text-3xl font-extrabold text-gradient">+ 350</p>
                <p className="text-sm text-graphite-400">serviços realizados</p>
              </div>
              <div>
                <p className="font-display text-3xl font-extrabold text-gradient">100%</p>
                <p className="text-sm text-graphite-400">garantia nos serviços</p>
              </div>
            </div>

            <div className="mt-8 relative overflow-hidden rounded-2xl border border-graphite-800/80">
              <img
                src="https://images.pexels.com/photos/10558599/pexels-photo-10558599.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="Técnico reparando um computador desktop"
                loading="lazy"
                className="w-full h-48 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-graphite-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-4 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-neon-green animate-pulse" />
                <span className="text-sm font-semibold text-white">Trabalho em andamento</span>
              </div>
            </div>
          </div>

          {/* Right grid */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {differentials.map((d, i) => (
              <Card key={d.title} item={d} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
