// Placeholder number — substitua pelo número real da D&R INFORMÁTICA (ex: 11987654321)
export const WHATSAPP_NUMBER = '(66) 98407-6342';

export function buildWhatsAppLink(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/55${6698112730}?text=${encoded}`;
}

export const whatsappMessages = {
  general:
    'Olá! Vim pelo site da D&R INFORMÁTICA e gostaria de solicitar um orçamento.',
  formatting:
    'Olá! Vim pelo site da D&R INFORMÁTICA e tenho interesse no serviço de *Formatação e Instalação de Sistemas*. Pode me passar mais detalhes e o valor?',
  maintenance:
    'Olá! Vim pelo site da D&R INFORMÁTICA e preciso de *Manutenção Preventiva e Troca de Pasta Térmica*. Pode me ajudar com o orçamento?',
  upgrade:
    'Olá! Vim pelo site da D&R INFORMÁTICA e quero fazer um *Upgrade / Troca de Peças* (SSD, RAM, Tela, Fonte). Pode me orientar?',
  optimization:
    'Olá! Vim pelo site da D&R INFORMÁTICA e preciso de *Otimização e Limpeza de Software*. Quanto fica e como funciona?',
};
