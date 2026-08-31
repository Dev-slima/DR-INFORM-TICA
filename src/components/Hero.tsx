import { MessageCircle, ShieldCheck, Clock, Wrench, ArrowRight, Star } from 'lucide-react';
import { buildWhatsAppLink, whatsappMessages } from '@/lib/whatsapp';

const badges = [
  { icon: ShieldCheck, label: 'Garantia nos serviços' },
  { icon: Clock, label: 'Atendimento ágil' },
  { icon: Wrench, label: 'Diagnóstico transparente' },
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
          src="https://images.pexels.com/photos/1432673/pexels-photo-1432673.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
          alt="Placa-mãe de computador com chip Intel e componentes"
          className="h-full w-full object-cover opacity-25"
        />
      </div>
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute inset-0 bg-gradient-to-b from-graphite-950/70 via-graphite-950/85 to-graphite-950" />
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-navy-600/20 blur-[120px]" />
      <div className="absolute top-1/3 -right-32 h-[28rem] w-[28rem] rounded-full bg-neon-cyan/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left: copy */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-neon-cyan/30 bg-neon-cyan/5 px-4 py-1.5 text-xs font-semibold text-neon-cyan animate-fade-in-down">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon-cyan opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-neon-cyan" />
              </span>
              Assistência técnica especializada
            </div>

            <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-[1.05] tracking-tight text-white animate-fade-in-up">
              Seu computador{' '}
              <span className="text-gradient">com performance máxima</span> de volta.
            </h1>

            <p className="mt-6 max-w-xl text-lg sm:text-xl text-graphite-300 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              Formatação, manutenção, upgrade e otimização com diagnóstico transparente,
              agilidade e garantia. Resolva o problema do seu PC ou notebook sem dor de cabeça.
            </p>

            {/* Badges */}
            <div className="mt-8 flex flex-wrap gap-3 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              {badges.map((b) => (
                <div
                  key={b.label}
                  className="inline-flex items-center gap-2 rounded-full glass-card px-4 py-2 text-sm font-medium text-graphite-200"
                >
                  <b.icon className="h-4 w-4 text-neon-cyan" strokeWidth={2.5} />
                  {b.label}
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-9 flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <a
                href={buildWhatsAppLink(whatsappMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-neon-cyan to-neon-green px-7 py-4 text-base font-bold text-graphite-950 shadow-xl shadow-neon-cyan/25 transition-all duration-300 hover:shadow-neon-cyan/50 hover:-translate-y-0.5"
              >
                <MessageCircle className="h-5 w-5" strokeWidth={2.5} />
                Solicitar Orçamento no WhatsApp
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2.5} />
              </a>
              <a
                href="#servicos"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-graphite-700 bg-graphite-800/50 px-7 py-4 text-base font-semibold text-graphite-100 transition-all duration-300 hover:border-neon-cyan/40 hover:bg-graphite-800"
              >
                Ver serviços
              </a>
            </div>
          </div>

          {/* Right: visual card */}
          <div className="lg:col-span-5 animate-fade-in" style={{ animationDelay: '0.25s' }}>
            <div className="relative mx-auto max-w-md">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-neon-cyan/20 via-navy-600/10 to-transparent blur-2xl" />
              <div className="relative glass-card rounded-[2rem] p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-red-500/80" />
                    <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
                    <span className="h-3 w-3 rounded-full bg-neon-green/80" />
                  </div>
                  <span className="font-mono text-xs text-graphite-400">diagnostico.dr</span>
                </div>

                <div className="mt-6 space-y-3 font-mono text-sm">
                  <p className="text-neon-green">&gt; Iniciando diagnóstico do sistema...</p>
                  <p className="text-graphite-300">&gt; CPU: ok &nbsp; RAM: 16GB &nbsp; SSD: 512GB</p>
                  <p className="text-graphite-300">&gt; Temperatura: <span className="text-yellow-400">78°C</span> → recomendar troca de pasta térmica</p>
                  <p className="text-graphite-300">&gt; Sistema: lento → otimização recomendada</p>
                  <p className="text-neon-cyan">&gt; Status: pronto para orçamento ✓</p>
                </div>

                <div className="mt-6 rounded-xl bg-graphite-900/60 p-4 border border-graphite-700/50">
                  <div className="flex items-center gap-1 text-neon-green">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-2 text-sm text-graphite-300">
                    "Levou meu notebook morto e veio de volta voando. Nota 10!"
                  </p>
                  <p className="mt-1 text-xs text-graphite-400">— Cliente verificado</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-graphite-950 to-transparent" />
    </section>
  );
}
