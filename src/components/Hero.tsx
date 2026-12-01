import { MessageCircle, ShieldCheck, Clock, Wrench, ArrowRight, Star, Cpu, Code2, Network } from 'lucide-react';
import { buildWhatsAppLink, whatsappMessages, WHATSAPP_DISPLAY } from '@/lib/whatsapp';
import AICard from '@/components/AICard';

const badges = [
  { icon: ShieldCheck, label: 'Garantia nos serviços' },
  { icon: Clock, label: 'Atendimento ágil' },
  { icon: Wrench, label: 'Suporte & Desenvolvimento' },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16"
    >
      {/* Background image + layers */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="/images/hero-bg.jpg"
          alt="Circuito digital de alta precisão representando tecnologia e engenharia da D&R Informática"
          fetchPriority="high"
          width={1600}
          height={1067}
          className="h-full w-full object-cover opacity-20"
        />
      </div>
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute inset-0 bg-gradient-to-b from-graphite-950/75 via-graphite-950/85 to-graphite-950" />
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-navy-600/20 blur-[120px]" />
      <div className="absolute top-1/3 -right-32 h-[28rem] w-[28rem] rounded-full bg-neon-cyan/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left: copy */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-neon-cyan/30 bg-neon-cyan/10 px-4 py-1.5 text-xs font-semibold text-neon-cyan animate-fade-in-down">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon-cyan opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-neon-cyan" />
              </span>
              D&amp;R Informática — Tecnologia, Suporte &amp; Desenvolvimento Digital
            </div>

            <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.07] tracking-tight text-white animate-fade-in-up">
              Soluções completas em{' '}
              <span className="text-gradient">tecnologia, suporte técnico</span> e desenvolvimento digital.
            </h1>

            <p
              className="mt-6 max-w-xl text-lg sm:text-xl text-graphite-300 leading-relaxed animate-fade-in-up"
              style={{ animationDelay: '0.1s' }}
            >
              Da formatação, manutenção de PCs e notebooks e configuração de redes à criação de sites,
              Landing Pages e desenvolvimento de sistemas sob medida. Diagnóstico transparente e garantia real.
            </p>

            {/* Badges */}
            <div
              className="mt-8 flex flex-wrap gap-3 animate-fade-in-up"
              style={{ animationDelay: '0.2s' }}
            >
              {badges.map((b) => (
                <div
                  key={b.label}
                  className="inline-flex items-center gap-2 rounded-full glass-card px-4 py-2 text-sm font-medium text-graphite-200 transition-colors hover:border-neon-cyan/40"
                >
                  <b.icon className="h-4 w-4 text-neon-cyan" strokeWidth={2.5} />
                  {b.label}
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div
              className="mt-9 flex flex-col sm:flex-row gap-4 animate-fade-in-up"
              style={{ animationDelay: '0.3s' }}
            >
              <a
                href={buildWhatsAppLink(whatsappMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-neon-cyan to-neon-green px-7 py-4 text-base font-bold text-graphite-950 shadow-xl shadow-neon-cyan/25 transition-all duration-300 hover:shadow-neon-cyan/50 hover:-translate-y-0.5"
              >
                <MessageCircle className="h-5 w-5" strokeWidth={2.5} />
                Orçamento no WhatsApp
                <ArrowRight
                  className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={2.5}
                />
              </a>
              <a
                href="#valores"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-graphite-700 bg-graphite-800/60 px-7 py-4 text-base font-semibold text-graphite-100 transition-all duration-300 hover:border-neon-cyan/40 hover:bg-graphite-800"
              >
                Ver valores de referência
              </a>
            </div>

            <p className="mt-4 text-xs font-mono text-graphite-400">
              Atendimento direto pelo WhatsApp: <span className="text-neon-cyan">{WHATSAPP_DISPLAY}</span>
            </p>
          </div>

          {/* Right: Interactive AI Terminal Card */}
          <div className="lg:col-span-5 animate-fade-in" style={{ animationDelay: '0.25s' }}>
            <div className="relative mx-auto max-w-md">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-neon-cyan/20 via-navy-600/15 to-neon-green/10 blur-2xl" />
              <AICard className="glass-card ai-scanline rounded-[2rem] p-6 sm:p-8 shadow-2xl shadow-graphite-950/70">
                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-full bg-red-500/80" />
                      <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
                      <span className="h-3 w-3 rounded-full bg-neon-green/80" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-neon-cyan/25 bg-neon-cyan/10 px-2.5 py-0.5 font-mono text-[11px] text-neon-cyan">
                      <span className="h-1.5 w-1.5 rounded-full bg-neon-green" />
                      dr-core.ai
                    </span>
                  </div>

                  <div className="mt-6 space-y-2.5 font-mono text-xs sm:text-sm">
                    <p className="text-neon-green">&gt; Iniciando análise inteligente D&amp;R...</p>
                    <p className="text-graphite-300">
                      &gt; Hardware &amp; SO: <span className="text-white">Formatação + Otimização</span>
                    </p>
                    <p className="text-graphite-300">
                      &gt; Redes: <span className="text-neon-cyan">Cabeamento &amp; Wi-Fi estável</span>
                    </p>
                    <p className="text-graphite-300">
                      &gt; Digital: <span className="text-neon-green">Sites, Landing Pages &amp; Sistemas</span>
                    </p>
                    <p className="text-neon-cyan">&gt; Status: pronto para orçamento personalizado ✓</p>
                  </div>

                  {/* Quick module pills */}
                  <div className="mt-5 grid grid-cols-3 gap-2">
                    <div className="rounded-xl bg-graphite-900/75 border border-graphite-800 p-2.5 text-center">
                      <Cpu className="mx-auto h-4 w-4 text-neon-cyan" />
                      <p className="mt-1 text-[11px] font-semibold text-graphite-200">Suporte</p>
                    </div>
                    <div className="rounded-xl bg-graphite-900/75 border border-graphite-800 p-2.5 text-center">
                      <Network className="mx-auto h-4 w-4 text-neon-green" />
                      <p className="mt-1 text-[11px] font-semibold text-graphite-200">Redes</p>
                    </div>
                    <div className="rounded-xl bg-graphite-900/75 border border-graphite-800 p-2.5 text-center">
                      <Code2 className="mx-auto h-4 w-4 text-navy-400" />
                      <p className="mt-1 text-[11px] font-semibold text-graphite-200">Sistemas</p>
                    </div>
                  </div>

                  <div className="mt-5 rounded-xl bg-graphite-900/70 p-4 border border-graphite-700/50">
                    <div className="flex items-center gap-1 text-neon-green">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <p className="mt-2 text-sm text-graphite-200">
                      &ldquo;Atendimento rápido, transparente e resultado acima do esperado. Recomendo!&rdquo;
                    </p>
                    <p className="mt-1 text-xs text-graphite-400">— Cliente verificado D&amp;R Informática</p>
                  </div>
                </div>
              </AICard>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-graphite-950 to-transparent" />
    </section>
  );
}
