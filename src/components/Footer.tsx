import { Cpu, MessageCircle, Clock, MapPin, Phone, Mail } from 'lucide-react';
import { buildWhatsAppLink, whatsappMessages } from '@/lib/whatsapp';

const quickLinks = [
  { label: 'Início', href: '#hero' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'Depoimentos', href: '#depoimentos' },
];

const serviceLinks = [
  { label: 'Formatação de Sistemas', href: '#servicos' },
  { label: 'Manutenção Preventiva', href: '#servicos' },
  { label: 'Upgrade de Peças', href: '#servicos' },
  { label: 'Otimização de Software', href: '#servicos' },
];

const hours = [
  { day: 'Segunda a Sexta', time: '08h às 17:30h' },
  { day: 'Sábado', time: '08h às 11:30h' },
  { day: 'Domingo e feriados', time: 'Fechado' },
];

export default function Footer() {
  return (
    <footer id="contato" className="relative border-t border-graphite-800 bg-graphite-950">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon-cyan/40 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <a href="#hero" className="flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-navy-600 to-navy-800 ring-1 ring-neon-cyan/30">
                <Cpu className="h-5 w-5 text-neon-cyan" strokeWidth={2.5} />
              </span>
              <span className="font-display text-lg font-extrabold text-white">
                D<span className="text-neon-cyan">&amp;</span>R{' '}
                <span className="text-graphite-300 font-semibold text-sm">INFORMÁTICA</span>
              </span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-graphite-400 max-w-xs">
              Assistência técnica especializada em computadores e notebooks. Diagnóstico
              transparente, agilidade e garantia em todos os serviços.
            </p>
            <a
              href={buildWhatsAppLink(whatsappMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-neon-cyan to-neon-green px-5 py-2.5 text-sm font-bold text-graphite-950 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-neon-cyan/30"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={2.5} />
              Falar no WhatsApp
            </a>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Navegação</h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm text-graphite-400 transition-colors hover:text-neon-cyan"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Serviços</h3>
            <ul className="mt-4 space-y-2.5">
              {serviceLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm text-graphite-400 transition-colors hover:text-neon-cyan"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours + contact */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Atendimento</h3>
            <ul className="mt-4 space-y-3">
              {hours.map((h) => (
                <li key={h.day} className="flex items-start gap-2.5 text-sm">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-neon-cyan" strokeWidth={2} />
                  <span className="text-graphite-400">
                    <span className="text-graphite-200">{h.day}</span>
                    <br />
                    {h.time}
                  </span>
                </li>
              ))}
            </ul>

            <ul className="mt-5 space-y-2.5">
              <li className="flex items-center gap-2.5 text-sm text-graphite-400">
                <MapPin className="h-4 w-4 shrink-0 text-neon-cyan" strokeWidth={2} />
                <span>Sinop/MT</span>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-graphite-400">
                <Phone className="h-4 w-4 shrink-0 text-neon-cyan" strokeWidth={2} />
                <span>+55(66) 9811-27370</span>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-graphite-400">
                <Mail className="h-4 w-4 shrink-0 text-neon-cyan" strokeWidth={2} />
                <span>dr.tecinformatica@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-graphite-800 pt-6">
          <p className="text-xs text-graphite-500">
            © {new Date().getFullYear()} D&R INFORMÁTICA. Todos os direitos reservados.
          </p>
          <p className="text-xs text-graphite-500">
            Feito com dedicação para resolver o seu problema técnico.
          </p>
        </div>
      </div>
    </footer>
  );
}
