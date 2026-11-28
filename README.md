# A2 Serviços · Guincho 24hrs

Site de guincho 24h para o Sul de Sergipe e o Norte da Bahia, feito para tráfego pago (Google Ads). Feito com [Astro](https://astro.build), gera páginas estáticas e é publicado na Vercel.

## Rodar localmente

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera dist/
```

## Onde editar

| O quê | Arquivo |
| --- | --- |
| Telefone/WhatsApp, nome, domínio, ID do Google Tag Manager | `src/data/site.ts` |
| Serviços (textos e perguntas) | `src/data/servicos.ts` |
| Cidades atendidas | `src/data/cidades.ts` |
| Texto alternativo das fotos | `src/data/fotos.ts` |

Cada serviço vira `/servicos/<slug>/` e cada cidade vira `/guincho-em-<slug>/` (boas para usar como página de destino de anúncio por cidade).

## Fotos

Coloque as fotos reais em `fotos/<serviço>/` (ex.: `fotos/guincho-para-carros/foto1.jpg`). A primeira foto de cada pasta é otimizada no build. `fotos/geral/` vira o fundo do topo da home. Enquanto não houver foto, o site mostra o ícone do serviço.

## Conversões

Rastrear no Google Tag Manager os cliques em links que contêm `api.whatsapp.com` e `tel:`.
