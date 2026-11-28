export type Estado = 'Sergipe' | 'Bahia';

export interface Cidade {
  slug: string;
  nome: string;
  uf: 'SE' | 'BA';
  estado: Estado;
  sobre: string;
  vizinhas: string[];
}

export const ordemEstados: Estado[] = ['Sergipe', 'Bahia'];

export const cidades: Cidade[] = [
  {
    slug: 'estancia',
    nome: 'Estância',
    uf: 'SE',
    estado: 'Sergipe',
    sobre:
      'Estância é a maior cidade do Sul de Sergipe e fica às margens da BR-101. Atendemos no centro, nos bairros e na rodovia, além dos povoados do município.',
    vizinhas: ['Santa Luzia do Itanhy', 'Umbaúba', 'Arauá'],
  },
  {
    slug: 'umbauba',
    nome: 'Umbaúba',
    uf: 'SE',
    estado: 'Sergipe',
    sobre:
      'Umbaúba fica na BR-101, entre Estância e Cristinápolis. Atendemos quem quebrou na rodovia e também na cidade e nos povoados.',
    vizinhas: ['Cristinápolis', 'Estância', 'Indiaroba', 'Itabaianinha'],
  },
  {
    slug: 'cristinapolis',
    nome: 'Cristinápolis',
    uf: 'SE',
    estado: 'Sergipe',
    sobre:
      'Cristinápolis fica no extremo sul de Sergipe, perto da divisa com a Bahia. Atendemos na cidade, na BR-101 e nas estradas que ligam a Rio Real e Tomar do Geru.',
    vizinhas: ['Umbaúba', 'Tomar do Geru', 'Rio Real'],
  },
  {
    slug: 'itabaianinha',
    nome: 'Itabaianinha',
    uf: 'SE',
    estado: 'Sergipe',
    sobre:
      'Em Itabaianinha atendemos no centro, nos povoados e nas estradas que ligam a cidade a Umbaúba, Tomar do Geru e Arauá.',
    vizinhas: ['Tomar do Geru', 'Umbaúba', 'Arauá'],
  },
  {
    slug: 'tomar-do-geru',
    nome: 'Tomar do Geru',
    uf: 'SE',
    estado: 'Sergipe',
    sobre:
      'Tomar do Geru fica entre Itabaianinha e Cristinápolis. Atendemos na cidade e na zona rural, de dia ou de noite.',
    vizinhas: ['Itabaianinha', 'Cristinápolis', 'Tobias Barreto'],
  },
  {
    slug: 'indiaroba',
    nome: 'Indiaroba',
    uf: 'SE',
    estado: 'Sergipe',
    sobre:
      'Indiaroba fica no litoral sul de Sergipe. Atendemos na cidade, nos povoados e nas estradas da região, inclusive para quem está a passeio.',
    vizinhas: ['Santa Luzia do Itanhy', 'Umbaúba', 'Jandaíra'],
  },
  {
    slug: 'santa-luzia-do-itanhy',
    nome: 'Santa Luzia do Itanhy',
    uf: 'SE',
    estado: 'Sergipe',
    sobre:
      'Santa Luzia do Itanhy fica entre Estância e Indiaroba, no litoral sul. Atendemos na sede, nos povoados e nas estradas de acesso às praias.',
    vizinhas: ['Estância', 'Indiaroba', 'Umbaúba'],
  },
  {
    slug: 'tobias-barreto',
    nome: 'Tobias Barreto',
    uf: 'SE',
    estado: 'Sergipe',
    sobre:
      'Tobias Barreto fica no centro-sul de Sergipe, na divisa com a Bahia. Atendemos na cidade, na zona rural e nas estradas da região.',
    vizinhas: ['Tomar do Geru', 'Itabaianinha'],
  },
  {
    slug: 'araua',
    nome: 'Arauá',
    uf: 'SE',
    estado: 'Sergipe',
    sobre: 'Em Arauá atendemos na sede, nos povoados e nas estradas que ligam a Pedrinhas, Estância e Itabaianinha.',
    vizinhas: ['Pedrinhas', 'Estância', 'Itabaianinha'],
  },
  {
    slug: 'pedrinhas',
    nome: 'Pedrinhas',
    uf: 'SE',
    estado: 'Sergipe',
    sobre: 'Em Pedrinhas atendemos na cidade e nas estradas que ligam a Arauá e aos municípios vizinhos.',
    vizinhas: ['Arauá', 'Itabaianinha', 'Estância'],
  },
  {
    slug: 'rio-real',
    nome: 'Rio Real',
    uf: 'BA',
    estado: 'Bahia',
    sobre:
      'Rio Real fica no norte da Bahia, na divisa com Sergipe. Atendemos na cidade, na zona rural e nas estradas que ligam a Cristinápolis.',
    vizinhas: ['Cristinápolis', 'Jandaíra'],
  },
  {
    slug: 'jandaira',
    nome: 'Jandaíra',
    uf: 'BA',
    estado: 'Bahia',
    sobre:
      'Jandaíra fica no litoral norte da Bahia, na divisa com Sergipe. Atendemos na sede, nos povoados e nas estradas da região.',
    vizinhas: ['Indiaroba', 'Rio Real'],
  },
];

export function cidadePath(c: Cidade) {
  return `/guincho-em-${c.slug}/`;
}

export function cidadesPorEstado() {
  return ordemEstados
    .map((estado) => ({ estado, cidades: cidades.filter((c) => c.estado === estado) }))
    .filter((g) => g.cidades.length > 0);
}
