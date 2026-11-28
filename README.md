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

O site tem só 4 páginas: Início (`/`), Serviços (`/servicos/`, todos os serviços juntos), Área de atendimento (`/areas-atendidas/`, todas as cidades juntas) e Contato (`/contato/`). Sem página individual por serviço ou por cidade.

## Fotos

Coloque as fotos reais em `fotos/<serviço>/` (ex.: `fotos/guincho-para-carros/01.jpg`). Todas as fotos da pasta são otimizadas no build; a primeira (em ordem alfabética) é a foto principal do serviço e as outras aparecem na galeria da home. `fotos/geral/` vira o fundo do topo da home. Enquanto não houver foto, o site mostra o ícone do serviço.

## Conversões

Rastrear no Google Tag Manager os cliques em links que contêm `api.whatsapp.com` e `tel:`, e o evento `whatsapp_formulario` (envio do formulário da página de contato).
