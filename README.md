# Beatriz Serra — Nutricionista em Fortaleza e online

Site institucional de Beatriz Serra (@biaserranutri), nutricionista
em Fortaleza (CE) e online. Foco do perfil: especialista em mudar
hábitos de forma prática e sem sofrimento, com acompanhamento
nutricional pensado para a rotina.

Base: template Editorial Oliva Premium (Next.js App Router, TypeScript,
fontes locais Cormorant Garamond + Instrument Sans), personalizado com
paleta verde-petróleo profundo, bege quente, marfim e dourado suave
(das fotos e da identidade dela) e monograma BS. Nav sem
sombra/gradiente escuro no hero.

## Contato e pendências

- **WhatsApp confirmado:** +55 85 99658-7963. O link da bio do
  Instagram (bit.ly/beatrizserranutri) leva à página dela, cujo botão
  de WhatsApp aponta para esse número. Os CTAs usam
  `api.whatsapp.com/send?phone=5585996587963` com mensagens
  pré-preenchidas por modalidade (ver `lib/site.ts`).
- Pendências antes de divulgar: confirmar CRN, endereço/horários do
  atendimento presencial e detalhes do acompanhamento. Nenhum desses
  dados foi inventado no site.

## Desenvolvimento

```sh
npm ci
npm run dev
npm run build
npm run typecheck
```

## Deploy (Vercel)

1. Importe este repositório na Vercel (framework Next.js detectado automaticamente).
2. Nenhuma variável de ambiente é obrigatória. Opcional: `NEXT_PUBLIC_SITE_URL`
   com a URL pública final para metadados absolutos.
3. Deploy a partir da branch `main`.
