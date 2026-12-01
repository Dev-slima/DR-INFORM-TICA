import { useEffect, useState } from 'react';
import { Menu, X, MessageCircle, Pause, Play, Sparkles } from 'lucide-react';
import { buildWhatsAppLink, whatsappMessages } from '@/lib/whatsapp';

interface HeaderProps {
  aiPaused: boolean;
  onToggleAi: () => void;
}

const navLinks = [
  { label: 'Início', href: '#hero' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Valores', href: '#valores' },
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Contato', href: '#contato' },
];

export default function Header({ aiPaused, onToggleAi }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-graphite-950/85 backdrop-blur-xl border-b border-graphite-800/80 shadow-lg shadow-graphite-950/50'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between gap-3">
          {/* Logo */}
          <a href="#hero" className="group flex items-center gap-2.5 shrink-0">
            <span className="relative h-10 w-10 overflow-hidden rounded-full ring-2 ring-neon-cyan/40 transition-transform duration-300 group-hover:scale-105">
              <img
                src="/image01.jpg"
                alt="Logo D&R Informática"
                width={40}
                height={40}
                className="h-full w-full object-cover"
              />
            </span>
            <span className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-white">
              D<span className="text-neon-cyan">&amp;</span>R{' '}
              <span className="text-graphite-300 font-semibold text-sm sm:text-base">INFORMÁTICA</span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Navegação principal">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative px-3.5 py-2 text-sm font-medium text-graphite-200 transition-colors hover:text-white group"
              >
                {link.label}
                <span className="absolute inset-x-3.5 -bottom-0.5 h-0.5 origin-left scale-x-0 bg-neon-cyan transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          {/* Desktop actions */}
          <div className="hidden md:flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleAi}
              title={aiPaused ? 'Ativar animação neural de fundo' : 'Pausar animação neural de fundo'}
              className="inline-flex items-center gap-1.5 rounded-full border border-graphite-700/80 bg-graphite-900/70 px-3 py-2 text-xs font-medium text-graphite-300 transition-colors hover:border-neon-cyan/40 hover:text-white"
            >
              {aiPaused ? (
                <>
                  <Play className="h-3.5 w-3.5 text-neon-cyan" />
                  <span>Ativar IA</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5 text-neon-cyan" />
                  <span>Pausar IA</span>
                </>
              )}
            </button>

            <a
              href={buildWhatsAppLink(whatsappMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-neon-cyan to-neon-green px-5 py-2.5 text-sm font-bold text-graphite-950 shadow-lg shadow-neon-cyan/20 transition-all duration-300 hover:shadow-neon-cyan/40 hover:-translate-y-0.5"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={2.5} />
              WhatsApp
            </a>
          </div>

          {/* Mobile toggle */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={onToggleAi}
              aria-label={aiPaused ? 'Ativar animação neural' : 'Pausar animação neural'}
              className="grid h-10 w-10 place-items-center rounded-lg border border-graphite-800 bg-graphite-900/70 text-neon-cyan hover:bg-graphite-800 transition-colors"
            >
              {aiPaused ? <Play className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-lg text-graphite-200 hover:bg-graphite-800 transition-colors"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={open}
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          open ? 'max-h-[28rem] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="mx-4 mb-4 rounded-2xl glass-card p-4 flex flex-col gap-1" aria-label="Menu mobile">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-4 py-3 text-sm font-medium text-graphite-200 hover:bg-graphite-800 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={buildWhatsAppLink(whatsappMessages.general)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-neon-cyan to-neon-green px-5 py-3 text-sm font-bold text-graphite-950"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={2.5} />
            Falar no WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
