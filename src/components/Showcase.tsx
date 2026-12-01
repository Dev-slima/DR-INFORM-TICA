import { Code2, Cpu, CircuitBoard, Network } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';
import AICard from '@/components/AICard';
import type { LucideIcon } from 'lucide-react';

type ShowcaseItem = {
  image: string;
  alt: string;
  icon: LucideIcon;
  label: string;
  subtitle: string;
  span: string;
};

const items: ShowcaseItem[] = [
  {
    image: '/images/showcase-dev.jpg',
    alt: 'Notebook profissional com código de desenvolvimento web e sistemas em ambiente moderno',
    icon: Code2,
    label: 'Desenvolvimento Digital',
    subtitle: 'Sites, Landing Pages & Sistemas',
    span: 'sm:col-span-2 sm:row-span-2',
  },
  {
    image: '/images/showcase-cpu.jpg',
    alt: 'Processador instalado em placa-mãe profissional durante upgrade e manutenção de hardware',
    icon: Cpu,
    label: 'Hardware & Upgrades',
    subtitle: 'PCs e Notebooks',
    span: '',
  },
  {
    image: '/images/showcase-hardware.jpg',
    alt: 'Detalhe de alta precisão de placa eletrônica e microcomponentes',
    icon: CircuitBoard,
    label: 'Precisão Técnica',
    subtitle: 'Diagnóstico especializado',
    span: '',
  },
  {
    image: '/images/showcase-redes.jpg',
    alt: 'Rack de servidores e cabeamento estruturado de rede profissional',
    icon: Network,
    label: 'Redes & Infraestrutura',
    subtitle: 'Conectividade estável e segura',
    span: 'sm:col-span-2',
  },
];

function Tile({ item, index }: { item: ShowcaseItem; index: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${item.span}`}
      style={{ transitionDelay: `${index * 90}ms` }}
    >
      <AICard className="group h-full overflow-hidden rounded-2xl border border-graphite-800/80 bg-graphite-900">
        <img
          src={item.image}
          alt={item.alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-graphite-950 via-graphite-950/35 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-graphite-950/80 backdrop-blur-md ring-1 ring-neon-cyan/35">
            <item.icon className="h-5 w-5 text-neon-cyan" strokeWidth={2.2} />
          </span>
          <div className="rounded-xl bg-graphite-950/75 backdrop-blur-md px-3.5 py-2 border border-graphite-800/70">
            <p className="text-sm font-bold text-white leading-tight">{item.label}</p>
            <p className="text-xs text-graphite-300 mt-0.5">{item.subtitle}</p>
          </div>
        </div>
      </AICard>
    </div>
  );
}

export default function Showcase() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <section className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-50" />
      <div className="pointer-events-none absolute top-1/2 left-0 h-72 w-72 rounded-full bg-navy-700/20 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} max-w-2xl`}>
          <span className="text-sm font-semibold uppercase tracking-widest text-neon-cyan">
            Nossa estrutura
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
            Tecnologia e precisão em{' '}
            <span className="text-gradient-navy">cada projeto</span>
          </h2>
          <p className="mt-4 text-lg text-graphite-300">
            Atuamos com rigor técnico tanto no suporte de hardware e redes quanto no
            desenvolvimento de sites e sistemas modernos.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 auto-rows-[210px] sm:auto-rows-[230px] gap-4">
          {items.map((item, i) => (
            <Tile key={item.label} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
