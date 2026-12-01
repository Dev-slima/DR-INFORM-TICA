export const WHATSAPP_RAW = '5566984076342';
export const WHATSAPP_DISPLAY = '(66) 98407-6342';
export const WHATSAPP_INTL_DISPLAY = '+55 (66) 98407-6342';
export const CONTACT_EMAIL = 'deividsousalima04@gmail.com';

export function buildWhatsAppLink(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_RAW}?text=${encoded}`;
}

export const whatsappMessages = {
  general:
    'Olá! Vim pelo site da D&R Informática e gostaria de avaliar meu caso e solicitar um orçamento.',
  formatting:
    'Olá! Vim pelo site da D&R Informática e tenho interesse no serviço de *Formatação e Otimização* (R$ 100 – R$ 150). Pode avaliar meu caso?',
  softwareInstall:
    'Olá! Vim pelo site da D&R Informática e preciso de *Instalação de programas / SO / Office* (R$ 50 – R$ 120). Pode me passar o orçamento exato?',
  maintenance:
    'Olá! Vim pelo site da D&R Informática e preciso de *Manutenção de PC ou Notebook* (a partir de R$ 80). Pode avaliar meu equipamento?',
  networking:
    'Olá! Vim pelo site da D&R Informática e tenho interesse em *Configuração de Redes* (a partir de R$ 100). Podemos conversar?',
  websites:
    'Olá! Vim pelo site da D&R Informática e quero solicitar um orçamento para *Criação de Site / Landing Page* (a partir de R$ 400).',
  systems:
    'Olá! Vim pelo site da D&R Informática e gostaria de conversar sobre *Desenvolvimento de Sistemas* sob medida.',
};
