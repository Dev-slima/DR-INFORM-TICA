import { Zap, Eye, ShieldCheck, Clock, HeartHandshake, BadgeCheck } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';
import AICard from '@/components/AICard';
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
      'Diagnóstico rápido e prazo de entrega cumprido. Soluções práticas sem enrolação para você não ficar parado.',
  },
  {
    icon: Eye,
    title: 'Transparência no orçamento',
    description:
      'Você entende exatamente o que será feito e o valor antes da aprovação. Sem surpresas na hora de pagar.',
  },
  {
    icon: ShieldCheck,
    title: 'Garantia dos serviços',
    description:
      'Todo trabalho técnico e projeto digital conta com suporte e garantia real para sua total tranquilidade.',
  },
  {
    icon: Clock,
    title: 'Atendimento flexível',
    description:
      'Atendimento direto pelo WhatsApp, com horários que cabem na sua rotina e sem filas de espera.',
  },
  {
    icon: HeartHandshake,
    title: 'Trato humano',
    description:
      'Linguagem simples, direta e sem termos confusos. Aqui você é atendido de pessoa para pessoa.',
  },
  {
    icon: BadgeCheck,
    title: 'Padrão profissional',
    description:
      'Boas práticas em hardware, redes e desenvolvimento digital usando ferramentas modernas e confiáveis.',
  },
];

function Card({ item, index }: { item: Differential; index: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} h-full`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <AICard className="group h-full rounded-2xl glass-card p-6 hover:border-neon-cyan/30">
        <div className="relative z-10">
          <div className="inline-grid h-12 w-12 place-items-center rounded-xl bg-graphite-800/80 ring-1 ring-graphite-700 transition-all duration-500 group-hover:bg-navy-800 group-hover:ring-neon-cyan/40">
            <item.icon className="h-6 w-6 text-neon-cyan" strokeWidth={2} />
          </div>
          <h3 className="mt-4 font-display text-lg font-bold text-white">{item.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-graphite-300">{item.description}</p>
        </div>
      </AICard>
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
          <div
            ref={ref}
            className={`reveal ${visible ? 'is-visible' : ''} lg:col-span-5 lg:sticky lg:top-28`}
          >
            <span className="text-sm font-semibold uppercase tracking-widest text-neon-cyan">
              Sobre nós
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
              Por que confiar na{' '}
              <span className="text-gradient">D&amp;R INFORMÁTICA</span>
            </h2>
            <p className="mt-5 text-lg text-graphite-300 leading-relaxed">
              Unimos suporte técnico de confiança, infraestrutura de redes e desenvolvimento
              digital sob medida. Nosso objetivo é resolver seu problema de verdade, com clareza
              total e compromisso com o resultado.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4 rounded-2xl glass-card p-5">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-extrabold text-gradient">+3</p>
                <p className="mt-1 text-xs sm:text-sm text-graphite-400">anos de experiência</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-extrabold text-gradient">+350</p>
                <p className="mt-1 text-xs sm:text-sm text-graphite-400">serviços realizados</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-extrabold text-gradient">100%</p>
                <p className="mt-1 text-xs sm:text-sm text-graphite-400">transparência</p>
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
