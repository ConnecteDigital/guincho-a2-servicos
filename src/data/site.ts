// Dados centrais da empresa. Altere aqui e o site inteiro é atualizado.

// Formato: 55 + DDD + número, só dígitos
const PHONE_DIGITS = '5579996897502';

export const site = {
  name: 'A2 Serviços',
  tagline: 'Guincho 24 horas',
  // TROCAR quando o domínio for definido (também em astro.config.mjs e public/robots.txt)
  url: 'https://a2servicosguincho.com.br',
  region: 'Sul de Sergipe e Norte da Bahia',
  state: 'SE',
  phoneDigits: PHONE_DIGITS,
  // Exibição: (79) 99689-7502
  phoneDisplay: `(${PHONE_DIGITS.slice(2, 4)}) ${PHONE_DIGITS.slice(4, 9)}-${PHONE_DIGITS.slice(9)}`,
  tel: `tel:+${PHONE_DIGITS}`,
  description:
    'Guincho 24 horas no Sul de Sergipe e Norte da Bahia: Estância, Umbaúba, Cristinápolis, Itabaianinha, Tobias Barreto, Rio Real e região. Reboque de carros, motos e utilitários. Chame no WhatsApp.',
};

export const DEFAULT_WHATSAPP_MESSAGE = 'Olá! Vim pelo site da A2 Serviços e preciso de um guincho.';

export function whatsappUrl(message: string = DEFAULT_WHATSAPP_MESSAGE) {
  return `https://api.whatsapp.com/send?phone=${site.phoneDigits}&text=${encodeURIComponent(message)}`;
}

// Contêiner do Google Tag Manager. Deixe vazio até o cliente mandar o ID (ex.: 'GTM-XXXXXXX').
export const gtmId = 'GTM-MSJMMXN8';
