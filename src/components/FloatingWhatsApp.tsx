import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppLink, whatsappMessages } from '@/lib/whatsapp';

export default function FloatingWhatsApp() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={buildWhatsAppLink(whatsappMessages.general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className={`group fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-50 inline-grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-neon-cyan to-neon-green text-graphite-950 shadow-2xl shadow-neon-cyan/40 transition-all duration-500 hover:scale-110 ${
        show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'
      }`}
    >
      <span className="absolute inset-0 rounded-full bg-neon-cyan animate-pulse-ring" />
      <MessageCircle className="relative h-7 w-7" strokeWidth={2.5} />
      <span className="absolute right-16 whitespace-nowrap rounded-lg bg-graphite-800 px-3 py-1.5 text-xs font-semibold text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none hidden sm:block">
        Fale conosco agora
      </span>
    </a>
  );
}
