import { Cpu, CircuitBoard, Wrench, Zap } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';
import type { LucideIcon } from 'lucide-react';

type ShowcaseItem = {
  image: string;
  alt: string;
  icon: LucideIcon;
  label: string;
  span: string;
};

const items: ShowcaseItem[] = [
  {
    image:
      'https://images.pexels.com/photos/30469973/pexels-photo-30469973.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Setup gamer com iluminação RGB e PC com ventiladores brilhantes',
    icon: Zap,
    label: 'Performance',
    span: 'sm:col-span-2 sm:row-span-2',
  },
  {
    image:
      'https://images.pexels.com/photos/28675583/pexels-photo-28675583.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Componentes eletrônicos de uma placa-mãe de computador',
    icon: CircuitBoard,
    label: 'Hardware',
    span: '',
  },
  {
    image:
      'https://images.pexels.com/photos/12741856/pexels-photo-12741856.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Técnico trabalhando em uma placa-mãe em bancada de laboratório',
    icon: Wrench,
    label: 'Manutenção',
    span: '',
  },
  {
    image:
      'https://images.pexels.com/photos/9242898/pexels-photo-9242898.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Engenheiro soldando componentes em uma placa-mãe',
    icon: Cpu,
    label: 'Precisão',
    span: 'sm:col-span-2',
  },
];

function Tile({ item, index }: { item: ShowcaseItem; index: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} group relative overflow-hidden rounded-2xl border border-graphite-800/80 ${item.span}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <img
        src={item.image}
        alt={item.alt}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-graphite-950 via-graphite-950/30 to-transparent" />
      <div className="absolute inset-0 ring-1 ring-inset ring-neon-cyan/0 transition-all duration-500 group-hover:ring-neon-cyan/30" />
      <div className="absolute bottom-4 left-4 flex items-center gap-2">
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-graphite-950/70 backdrop-blur ring-1 ring-neon-cyan/30">
          <item.icon className="h-4.5 w-4.5 text-neon-cyan" strokeWidth={2.5} />
        </span>
        <span className="rounded-lg bg-graphite-950/70 backdrop-blur px-3 py-1.5 text-sm font-bold text-white">
          {item.label}
        </span>
      </div>
    </div>
  );
}

export default function Showcase() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <section className="relative py-20 sm:py-28">
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="absolute top-1/2 left-0 h-72 w-72 rounded-full bg-navy-700/20 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} max-w-2xl`}>
          <span className="text-sm font-semibold uppercase tracking-widest text-neon-cyan">
            Nossa bancada
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
            Tecnologia e precisão em{' '}
            <span className="text-gradient-navy">cada detalhe</span>
          </h2>
          <p className="mt-4 text-lg text-graphite-300">
            Trabalhamos com equipamentos modernos e cuidado técnico em cada componente —
            da placa-mãe ao upgrade completo.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 auto-rows-[200px] sm:auto-rows-[220px] gap-4">
          {items.map((item, i) => (
            <Tile key={item.label} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
