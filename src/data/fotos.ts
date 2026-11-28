import type { ImageMetadata } from 'astro';

// Fotos reais dos serviços, uma por serviço (src/assets/fotos/<slug>.jpg).
// Os originais ficam em fotos/<slug>/ na raiz do repositório; scripts/fotos.mjs converte no build.
// Enquanto não houver foto, o site mostra o ícone do serviço no lugar.
const arquivos = import.meta.glob<{ default: ImageMetadata }>('../assets/fotos/*.jpg', { eager: true });

const alts: Record<string, string> = {
  'guincho-para-carros': 'Guincho da A2 Serviços transportando um carro',
  'guincho-para-motos': 'Moto presa no guincho da A2 Serviços',
  'guincho-para-utilitarios': 'Caminhonete sendo rebocada pelo guincho da A2 Serviços',
  'remocao-apos-acidente': 'Remoção de veículo acidentado pela A2 Serviços',
  'transporte-de-veiculos': 'Veículo transportado entre cidades pela A2 Serviços',
  'carga-de-bateria': 'Carga de bateria em carro parado',
  'troca-de-pneu': 'Troca de pneu feita pela A2 Serviços',
  'pane-seca': 'Atendimento de pane seca pela A2 Serviços',
  geral: 'Guincho da A2 Serviços em atendimento',
};

export interface Foto {
  src: ImageMetadata;
  alt: string;
}

export function fotoDoServico(slug: string): Foto | undefined {
  const mod = arquivos[`../assets/fotos/${slug}.jpg`];
  if (!mod) return undefined;
  return { src: mod.default, alt: alts[slug] ?? 'Guincho da A2 Serviços em atendimento' };
}

// Foto de fundo do topo da home: fotos/geral/ ou, se não houver, a do guincho para carros
export function fotoPrincipal(): Foto | undefined {
  return fotoDoServico('geral') ?? fotoDoServico('guincho-para-carros');
}
