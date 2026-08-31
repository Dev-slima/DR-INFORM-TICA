import { Monitor, Wrench, HardDrive, Sparkles, MessageCircle, ArrowUpRight } from 'lucide-react';
import { buildWhatsAppLink, whatsappMessages } from '@/lib/whatsapp';
import { useReveal } from '@/hooks/useReveal';
import type { LucideIcon } from 'lucide-react';

type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
  message: string;
};

const services: Service[] = [
  {
    icon: Monitor,
    title: 'Formatação e Instalação de Sistemas',
    description:
      'Instalação completa do Windows ou Linux, drivers e programas essenciais, com backup dos seus dados.',
    features: ['Windows 10 / 11', 'Linux (distribuições)', 'Backup de dados'],
    message: whatsappMessages.formatting,
  },
  {
    icon: Wrench,
    title: 'Manutenção Preventiva e Troca de Pasta Térmica',
    description:
      'Limpeza interna, troca de pasta térmica e revisão para evitar superaquecimento e prolongar a vida útil.',
    features: ['Limpeza interna', 'Troca de pasta térmica', 'Revisão de coolers'],
    message: whatsappMessages.maintenance,
  },
  {
    icon: HardDrive,
    title: 'Upgrade e Troca de Peças',
    description:
      'Troca e upgrade de SSD, memória RAM, telas, fontes e mais para dar nova vida ao seu equipamento.',
    features: ['SSD / NVMe', 'Memória RAM', 'Telas e fontes'],
    message: whatsappMessages.upgrade,
  },
  {
    icon: Sparkles,
    title: 'Otimização e Limpeza de Software',
    description:
      'Remoção de lentidão, programas inúteis, vírus e otimização do sistema para máximo desempenho.',
    features: ['Remoção de vírus', 'Limpeza de sistema', 'Ajuste de performance'],
    message: whatsappMessages.optimization,
  },
];

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <article className="group relative h-full overflow-hidden rounded-2xl glass-card p-6 sm:p-7 transition-all duration-500 hover:-translate-y-2 hover:border-neon-cyan/40 hover:shadow-2xl hover:shadow-neon-cyan/10">
        {/* hover glow */}
        <div className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-gradient-to-br from-neon-cyan/10 via-transparent to-navy-600/10" />

        <div className="relative">
          <div className="inline-grid h-14 w-14 place-items-center rounded-xl bg-gradient-to-br from-navy-700 to-navy-900 ring-1 ring-neon-cyan/20 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
            <service.icon className="h-7 w-7 text-neon-cyan" strokeWidth={2} />
          </div>

          <h3 className="mt-5 font-display text-xl font-bold text-white">
            {service.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-graphite-300">
            {service.description}
          </p>

          <ul className="mt-4 space-y-2">
            {service.features.map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-graphite-200">
                <span className="h-1.5 w-1.5 rounded-full bg-neon-green" />
                {f}
              </li>
            ))}
          </ul>

          <a
            href={buildWhatsAppLink(service.message)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-neon-cyan/30 bg-neon-cyan/5 px-4 py-3 text-sm font-semibold text-neon-cyan transition-all duration-300 hover:bg-neon-cyan hover:text-graphite-950 group/btn"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={2.5} />
            Solicitar este serviço
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" strokeWidth={2.5} />
          </a>
        </div>
      </article>
    </div>
  );
}

export default function Services() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <section id="servicos" className="relative py-20 sm:py-28">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[40rem] w-[40rem] rounded-full bg-navy-900/30 blur-[160px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} max-w-2xl`}>
          <span className="text-sm font-semibold uppercase tracking-widest text-neon-cyan">
            Nossos serviços
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
            Soluções completas para o seu{' '}
            <span className="text-gradient-navy">equipamento</span>
          </h2>
          <p className="mt-4 text-lg text-graphite-300">
            Cada serviço tem um canal direto de atendimento. Escolha o que você precisa e fale
            com a gente agora mesmo pelo WhatsApp.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <ServiceCard key={s.title} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
