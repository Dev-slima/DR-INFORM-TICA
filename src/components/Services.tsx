import {
  Monitor,
  AppWindow,
  Wrench,
  Network,
  Globe,
  Code2,
  MessageCircle,
  ArrowUpRight,
  BadgeDollarSign,
} from 'lucide-react';
import { buildWhatsAppLink, whatsappMessages } from '@/lib/whatsapp';
import { useReveal } from '@/hooks/useReveal';
import AICard from '@/components/AICard';
import type { LucideIcon } from 'lucide-react';

type Service = {
  icon: LucideIcon;
  title: string;
  price: string;
  note?: string;
  description: string;
  features: string[];
  message: string;
  highlight?: boolean;
};

const services: Service[] = [
  {
    icon: Monitor,
    title: 'Formatação e otimização',
    price: 'R$ 100 – R$ 150',
    description:
      'Formatação completa com sistema limpo, drivers atualizados, remoção de lentidão e ajuste fino de desempenho.',
    features: ['Backup seguro de arquivos', 'Windows ou Linux otimizado', 'Ajuste de performance'],
    message: whatsappMessages.formatting,
  },
  {
    icon: AppWindow,
    title: 'Instalação de programas / SO / Office',
    price: 'R$ 50 – R$ 120',
    note: 'serviço • licenças à parte',
    description:
      'Instalação e configuração técnica de sistemas operacionais, pacote Office e softwares essenciais para trabalho ou estudo.',
    features: ['Configuração de SO e drivers', 'Pacote Office e utilitários', 'Licenças adquiridas à parte'],
    message: whatsappMessages.softwareInstall,
  },
  {
    icon: Wrench,
    title: 'Manutenção de PC e notebook',
    price: 'a partir de R$ 80',
    note: 'peças à parte',
    description:
      'Diagnóstico completo, limpeza preventiva, troca de pasta térmica, upgrade de SSD/RAM e substituição de componentes.',
    features: ['Limpeza e pasta térmica', 'Upgrade de SSD e memória RAM', 'Troca de peças (à parte)'],
    message: whatsappMessages.maintenance,
  },
  {
    icon: Network,
    title: 'Configuração de redes',
    price: 'a partir de R$ 100',
    description:
      'Estruturação e otimização de redes cabeadas e Wi-Fi para residências e empresas com estabilidade e segurança.',
    features: ['Roteadores e repetidores', 'Compartilhamento em rede local', 'Segurança e estabilidade'],
    message: whatsappMessages.networking,
  },
  {
    icon: Globe,
    title: 'Criação de sites / Landing Pages',
    price: 'a partir de R$ 400',
    description:
      'Páginas modernas, rápidas e responsivas pensadas para fortalecer sua marca e converter clientes pelo WhatsApp.',
    features: ['Design responsivo profissional', 'Integração com WhatsApp', 'Otimizado para Google'],
    message: whatsappMessages.websites,
    highlight: true,
  },
  {
    icon: Code2,
    title: 'Desenvolvimento de sistemas',
    price: 'sob consulta',
    description:
      'Sistemas web e automações sob medida para organizar processos, atendimento, controle interno e escalar seu negócio.',
    features: ['Projeto sob medida', 'Painéis e automações', 'Suporte técnico dedicado'],
    message: whatsappMessages.systems,
    highlight: true,
  },
];

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} h-full`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <AICard className="group h-full overflow-hidden rounded-2xl glass-card p-6 sm:p-7 hover:shadow-2xl hover:shadow-neon-cyan/10">
        <article className="relative z-10 flex h-full flex-col">
          <div className="flex items-start justify-between gap-3">
            <div className="inline-grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-navy-700 to-navy-900 ring-1 ring-neon-cyan/25 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
              <service.icon className="h-6 w-6 text-neon-cyan" strokeWidth={2} />
            </div>

            <div className="text-right">
              <span
                className={`inline-block rounded-full px-3 py-1 font-mono text-xs font-bold ${
                  service.highlight
                    ? 'bg-neon-cyan/15 text-neon-cyan ring-1 ring-neon-cyan/35'
                    : 'bg-neon-green/10 text-neon-green ring-1 ring-neon-green/30'
                }`}
              >
                {service.price}
              </span>
              {service.note && (
                <p className="mt-1 text-[11px] text-graphite-400">{service.note}</p>
              )}
            </div>
          </div>

          <h3 className="mt-5 font-display text-xl font-bold text-white">
            {service.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-graphite-300">
            {service.description}
          </p>

          <ul className="mt-4 space-y-2 flex-1">
            {service.features.map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-graphite-200">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-neon-green" />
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
            Solicitar orçamento
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
              strokeWidth={2.5}
            />
          </a>
        </article>
      </AICard>
    </div>
  );
}

export default function Services() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const { ref: pricingRef, visible: pricingVisible } = useReveal<HTMLDivElement>();

  return (
    <section id="servicos" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[40rem] w-[40rem] rounded-full bg-navy-900/25 blur-[160px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} max-w-3xl`}>
          <span className="text-sm font-semibold uppercase tracking-widest text-neon-cyan">
            Serviços &amp; Soluções
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
            D&amp;R Informática —{' '}
            <span className="text-gradient-navy">Tecnologia de ponta a ponta</span>
          </h2>
          <p className="mt-4 text-lg text-graphite-300">
            Soluções completas em tecnologia, suporte técnico e desenvolvimento digital. Escolha o
            serviço ideal e fale direto conosco pelo WhatsApp.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <ServiceCard key={s.title} service={s} index={i} />
          ))}
        </div>

        {/* Dedicated Reference Pricing Summary Card */}
        <div
          id="valores"
          ref={pricingRef}
          className={`reveal ${pricingVisible ? 'is-visible' : ''} mt-16 scroll-mt-28`}
        >
          <AICard tilt={false} className="overflow-hidden rounded-3xl glass-card p-6 sm:p-10">
            <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-neon-green/30 bg-neon-green/10 px-3.5 py-1 text-xs font-semibold text-neon-green">
                  <BadgeDollarSign className="h-4 w-4" />
                  Transparência total
                </div>
                <h3 className="mt-4 font-display text-2xl sm:text-3xl font-extrabold text-white">
                  Valores de referência
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-graphite-300">
                  Fale conosco no WhatsApp para avaliar seu caso e passar o orçamento exato,
                  sem compromisso e sem surpresas.
                </p>
                <a
                  href={buildWhatsAppLink(whatsappMessages.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-neon-cyan to-neon-green px-6 py-3.5 text-sm font-bold text-graphite-950 shadow-lg shadow-neon-cyan/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-neon-cyan/45"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={2.5} />
                  Avaliar meu caso no WhatsApp
                </a>
              </div>

              <div className="lg:col-span-7">
                <ul className="divide-y divide-graphite-800/80 rounded-2xl border border-graphite-800/80 bg-graphite-950/60 px-5 py-2">
                  {services.map((item) => (
                    <li
                      key={item.title}
                      className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 py-3.5"
                    >
                      <div>
                        <p className="text-sm font-semibold text-white">{item.title}</p>
                        {item.note && (
                          <p className="text-xs text-graphite-400">({item.note})</p>
                        )}
                      </div>
                      <span className="font-mono text-sm font-bold text-neon-cyan shrink-0">
                        {item.price}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </AICard>
        </div>
      </div>
    </section>
  );
}
