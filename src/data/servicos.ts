import type { IconName } from './icons';

export interface Faq {
  q: string;
  a: string;
}

export interface Servico {
  slug: string;
  nome: string;
  // Título principal da página (H1 e title)
  keyword: string;
  resumo: string;
  metaDescription: string;
  icon: IconName;
  intro: string[];
  sinais: string[];
  comoFazemos: string[];
  faq: Faq[];
}

// ATENÇÃO: lista sugerida. Confirmar com o cliente o que ele FAZ e o que NÃO faz
// antes de subir a campanha (cada serviço errado aqui vira chamado perdido).
export const servicos: Servico[] = [
  {
    slug: 'guincho-para-carros',
    nome: 'Guincho para Carros',
    keyword: 'Guincho para carro 24 horas',
    resumo: 'Reboque de carro quebrado, batido ou que não liga, da estrada ou de casa até a oficina.',
    metaDescription:
      'Guincho para carro 24 horas no Sul de Sergipe e Norte da Bahia. Carro quebrado, batido ou sem partida? A A2 Serviços busca onde você estiver. Chame no WhatsApp.',
    icon: 'tow',
    intro: [
      'Carro parou na estrada, não liga na garagem ou ficou sem condições de rodar depois de uma batida? A A2 Serviços atende 24 horas, inclusive de madrugada, fins de semana e feriados, em Estância, Umbaúba, Cristinápolis, Itabaianinha, Tobias Barreto e cidades vizinhas.',
      'Levamos o seu carro até a oficina, concessionária ou para casa, com o veículo bem preso e transportado com cuidado durante todo o trajeto.',
    ],
    sinais: [
      'Carro quebrou na estrada ou na rua e não sai do lugar',
      'Motor não pega e a bateria não é o problema',
      'Veículo batido sem condições de rodar',
      'Problema de câmbio, embreagem ou freio',
      'Carro parado há muito tempo que precisa ir para a oficina',
    ],
    comoFazemos: [
      'Você chama no WhatsApp ou liga e manda a localização',
      'O guincho sai até o local onde o carro está',
      'Prendemos o veículo com segurança no guincho',
      'Entregamos no endereço que você escolher',
    ],
    faq: [
      {
        q: 'Vocês buscam o carro na estrada?',
        a: 'Sim. Atendemos nas rodovias e estradas da região, além de ruas, garagens e estacionamentos.',
      },
      {
        q: 'Posso ir junto com o guincho?',
        a: 'Na maioria dos casos, sim. Confirme pelo WhatsApp quantas pessoas precisam de transporte.',
      },
    ],
  },
  {
    slug: 'guincho-para-motos',
    nome: 'Guincho para Motos',
    keyword: 'Guincho para moto 24 horas',
    resumo: 'Transporte de moto quebrada, sem partida ou acidentada, com a moto bem presa.',
    metaDescription:
      'Guincho para moto 24 horas no Sul de Sergipe e Norte da Bahia. Moto quebrada ou acidentada? A A2 Serviços busca e leva até a oficina. Chame no WhatsApp.',
    icon: 'moto',
    intro: [
      'Moto quebrada não se empurra por quilômetros. A A2 Serviços busca a sua moto onde ela estiver e leva até a oficina ou até a sua casa, a qualquer hora do dia ou da noite.',
      'A moto é amarrada com cintas próprias para não tombar nem riscar durante o transporte.',
    ],
    sinais: [
      'Moto não liga ou apagou no meio do caminho',
      'Pneu furado sem como seguir viagem',
      'Corrente arrebentada ou problema na transmissão',
      'Moto envolvida em acidente',
    ],
    comoFazemos: [
      'Você manda a localização pelo WhatsApp',
      'O guincho vai até onde a moto está',
      'Prendemos a moto com cintas para transporte seguro',
      'Entregamos na oficina ou no endereço combinado',
    ],
    faq: [
      {
        q: 'Vocês transportam moto grande?',
        a: 'Sim. Atendemos motos de baixa e alta cilindrada. Informe o modelo pelo WhatsApp.',
      },
    ],
  },
  {
    slug: 'guincho-para-utilitarios',
    nome: 'Guincho para Utilitários e Caminhonetes',
    keyword: 'Guincho para caminhonete e utilitário',
    resumo: 'Reboque de caminhonetes, SUVs, vans e utilitários leves.',
    metaDescription:
      'Guincho para caminhonete, SUV, van e utilitário 24 horas no Sul de Sergipe e Norte da Bahia. A A2 Serviços atende na estrada e na cidade. Chame no WhatsApp.',
    icon: 'truck',
    intro: [
      'Caminhonete, SUV, van ou utilitário de trabalho parado? A A2 Serviços faz o reboque de veículos maiores com o mesmo cuidado, 24 horas por dia.',
      'Atendemos quem trabalha na estrada e no campo, em todo o Sul de Sergipe e nas cidades da Bahia próximas da divisa.',
    ],
    sinais: [
      'Caminhonete ou SUV quebrou na estrada',
      'Van ou utilitário de trabalho parado',
      'Veículo atolado ou sem condições de rodar',
    ],
    comoFazemos: [
      'Você informa o modelo do veículo e a localização',
      'Confirmamos o atendimento e saímos até o local',
      'Fazemos a remoção com segurança',
      'Entregamos no destino combinado',
    ],
    faq: [
      {
        q: 'Qual o tamanho máximo de veículo que vocês levam?',
        a: 'Informe o modelo pelo WhatsApp que confirmamos na hora se o atendimento é possível.',
      },
    ],
  },
  {
    slug: 'remocao-apos-acidente',
    nome: 'Remoção de Veículo Acidentado',
    keyword: 'Guincho para remoção de veículo acidentado',
    resumo: 'Retirada do carro ou moto do local do acidente até a oficina, pátio ou casa.',
    metaDescription:
      'Remoção de veículo acidentado 24 horas no Sul de Sergipe e Norte da Bahia. A A2 Serviços retira o carro ou moto do local e leva onde você precisar.',
    icon: 'crash',
    intro: [
      'Depois de um acidente, o que você menos precisa é ficar esperando na beira da estrada. A A2 Serviços remove o veículo do local e leva até a oficina, o pátio ou a sua casa, a qualquer hora.',
      'Se houver feridos, ligue primeiro para o SAMU (192) ou para o Corpo de Bombeiros (193). Depois, chame o guincho.',
    ],
    sinais: [
      'Batida que deixou o carro sem condições de rodar',
      'Veículo saiu da pista ou caiu em vala',
      'Moto acidentada que precisa ser retirada do local',
    ],
    comoFazemos: [
      'Você chama e manda a localização do acidente',
      'Saímos até o local',
      'Removemos o veículo com segurança',
      'Entregamos onde você precisar',
    ],
    faq: [
      {
        q: 'Posso chamar o guincho antes da perícia?',
        a: 'Pode chamar, mas o veículo só é removido quando a autoridade no local liberar. Avise pelo WhatsApp se ainda há perícia ou polícia no local.',
      },
    ],
  },
  {
    slug: 'transporte-de-veiculos',
    nome: 'Transporte de Veículos',
    keyword: 'Transporte de veículos entre cidades',
    resumo: 'Levamos o seu veículo de uma cidade para outra, para oficina, compra ou mudança.',
    metaDescription:
      'Transporte de veículos entre cidades de Sergipe e Bahia. A A2 Serviços leva carro e moto para oficina, compra, venda ou mudança. Chame no WhatsApp.',
    icon: 'route',
    intro: [
      'Comprou um carro em outra cidade, vai levar para uma oficina de confiança ou está de mudança? A A2 Serviços faz o transporte do seu veículo entre cidades de Sergipe e da Bahia.',
      'Combine pelo WhatsApp a data, o ponto de saída e o destino.',
    ],
    sinais: [
      'Veículo comprado em outra cidade',
      'Carro que precisa ir para oficina ou concessionária longe',
      'Mudança de cidade',
      'Veículo sem documentação para rodar',
      'Trator ou máquina agrícola que precisa ser levada',
    ],
    comoFazemos: [
      'Você informa origem, destino e o veículo',
      'Combinamos a data e o horário',
      'Buscamos o veículo no ponto de saída',
      'Entregamos no destino',
    ],
    faq: [
      {
        q: 'Vocês levam para Aracaju e Salvador?',
        a: 'Fale com a gente pelo WhatsApp informando origem e destino que confirmamos o atendimento.',
      },
    ],
  },
  {
    slug: 'carga-de-bateria',
    nome: 'Carga de Bateria',
    keyword: 'Carga de bateria e auxílio na partida',
    resumo: 'Carro não pega por bateria fraca? Fazemos a chupeta no local.',
    metaDescription:
      'Carga de bateria e auxílio na partida 24 horas no Sul de Sergipe e Norte da Bahia. Carro não pega? A A2 Serviços vai até você. Chame no WhatsApp.',
    icon: 'battery',
    intro: [
      'Esqueceu o farol aceso ou a bateria arriou de manhã? Antes de rebocar, vale tentar a partida auxiliar. A A2 Serviços vai até você e faz a carga no local.',
      'Se o carro não pegar mesmo com a carga, ele já pode ser levado no guincho até a oficina.',
    ],
    sinais: [
      'Carro não dá sinal nenhum ao virar a chave',
      'Painel acende fraco e o motor não gira',
      'Luzes ou som ficaram ligados com o carro desligado',
    ],
    comoFazemos: [
      'Você manda a localização',
      'Vamos até o veículo',
      'Fazemos a partida auxiliar com equipamento próprio',
      'Se não resolver, levamos o carro no guincho',
    ],
    faq: [
      {
        q: 'Vocês vendem bateria?',
        a: 'Confirme pelo WhatsApp. O atendimento padrão é a carga para o carro voltar a funcionar.',
      },
    ],
  },
  {
    slug: 'troca-de-pneu',
    nome: 'Troca de Pneu',
    keyword: 'Troca de pneu na estrada',
    resumo: 'Pneu furou e você está sem macaco, sem chave ou sem estepe em condições?',
    metaDescription:
      'Troca de pneu 24 horas no Sul de Sergipe e Norte da Bahia. Pneu furou na estrada? A A2 Serviços vai até você. Chame no WhatsApp.',
    icon: 'tire',
    intro: [
      'Pneu furado na estrada, à noite, sem ferramenta ou com o parafuso travado? A A2 Serviços vai até você e faz a troca pelo estepe.',
      'Se o estepe também estiver ruim, levamos o carro no guincho até a borracharia mais próxima.',
    ],
    sinais: [
      'Pneu furado ou rasgado',
      'Sem macaco ou chave de roda',
      'Parafuso da roda travado',
      'Lugar perigoso para trocar sozinho',
    ],
    comoFazemos: [
      'Você manda a localização',
      'Vamos até o veículo',
      'Trocamos o pneu pelo estepe',
      'Se não houver estepe, levamos até a borracharia',
    ],
    faq: [
      {
        q: 'E se eu não tiver estepe?',
        a: 'Levamos o carro no guincho até uma borracharia ou até o endereço que você escolher.',
      },
    ],
  },
  {
    slug: 'pane-seca',
    nome: 'Pane Seca',
    keyword: 'Socorro para pane seca',
    resumo: 'Acabou o combustível no meio da estrada? Levamos o carro até o posto mais próximo.',
    metaDescription:
      'Socorro para pane seca 24 horas no Sul de Sergipe e Norte da Bahia. Acabou o combustível? A A2 Serviços vai até você. Chame no WhatsApp.',
    icon: 'fuel',
    intro: [
      'O ponteiro foi para a reserva e o carro parou antes do posto? A A2 Serviços vai até você e leva o carro até o posto de combustível mais próximo.',
      'Atendemos nas rodovias e estradas vicinais da região, onde os postos ficam longe uns dos outros.',
    ],
    sinais: ['Carro parou com o tanque vazio', 'Moto ficou sem gasolina longe do posto'],
    comoFazemos: [
      'Você manda a localização',
      'Vamos até o veículo',
      'Levamos o carro até o posto mais próximo',
    ],
    faq: [
      {
        q: 'Vocês levam combustível até o carro?',
        a: 'Confirme pelo WhatsApp. O atendimento padrão é levar o veículo no guincho até o posto.',
      },
    ],
  },
];
