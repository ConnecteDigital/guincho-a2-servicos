import type { ImageMetadata } from 'astro';

// Fotos reais dos serviços, uma por serviço (src/assets/fotos/<slug>.jpg).
// Os originais ficam em fotos/<slug>/ na raiz do repositório; scripts/fotos.mjs converte no build.
// Enquanto não houver foto, o site mostra o ícone do serviço no lugar.
const arquivos = import.meta.glob<{ default: ImageMetadata }>('../assets/fotos/*.jpg', { eager: true });

const alts: Record<string, string> = {
  'guincho-para-carros': 'Caminhonete batida sobre a plataforma do guincho amarelo da A2 Serviços',
  'guincho-para-motos': 'Moto presa no guincho da A2 Serviços',
  'guincho-para-utilitarios': 'Van transportada à noite na plataforma do guincho da A2 Serviços em Estância',
  'guincho-para-utilitarios-2': 'Caminhão baú leve carregado na plataforma do guincho da A2 Serviços',
  'remocao-apos-acidente': 'Caminhonete acidentada removida à noite pelo guincho da A2 Serviços',
  'transporte-de-veiculos': 'Trator transportado na plataforma do guincho da A2 Serviços em estrada de terra',
  'carga-de-bateria': 'Carga de bateria em carro parado',
  'troca-de-pneu': 'Troca de pneu feita pela A2 Serviços',
  'pane-seca': 'Atendimento de pane seca pela A2 Serviços',
  geral: 'Guincho da A2 Serviços removendo caminhonete acidentada à noite',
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

// Todas as fotos do serviço (principal + extras <slug>-2.jpg, <slug>-3.jpg...)
export function fotosDoServico(slug: string): Foto[] {
  const lista: Foto[] = [];
  const principal = fotoDoServico(slug);
  if (principal) lista.push(principal);
  for (let n = 2; arquivos[`../assets/fotos/${slug}-${n}.jpg`]; n++) {
    lista.push({ src: arquivos[`../assets/fotos/${slug}-${n}.jpg`].default, alt: alts[`${slug}-${n}`] ?? alts[slug] ?? 'Guincho da A2 Serviços em atendimento' });
  }
  return lista;
}

// Foto de fundo do topo da home: fotos/geral/ ou, se não houver, a do guincho para carros
export function fotoPrincipal(): Foto | undefined {
  return fotoDoServico('geral') ?? fotoDoServico('guincho-para-carros');
}
