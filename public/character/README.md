# Fetcherz Character Assets

Personagem oficial Fetcherz — Pixar/Disney 3D, masc brasileiro 28, navy suit + orange lapel pin, war room dark.
Gerado via davinci.ai a partir do char-sheet base. Ver memory `project_fetcherz_character.md` pra spec completa.

## Naming convention

Salve os 8 PNGs gerados nesta pasta com os nomes exatos abaixo (case-sensitive):

| Arquivo | Aspecto | Uso |
|---|---|---|
| `v1-base.png`              | 1:1   | Char sheet base / referência |
| `v2-hero.png`              | 16:9  | Hero da landing |
| `v3-agencia.png`           | 4:5   | UseCases card 1 — Agências |
| `v4-consultoria.png`       | 4:5   | UseCases card 2 — Consultorias |
| `v5-saas-b2b.png`          | 4:5   | UseCases card 3 — SaaS B2B |
| `v6-pme-b2b.png`           | 4:5   | UseCases card 4 — PMEs B2B |
| `v7-cta-calendar.png`      | 16:9  | CTA Final |
| `v8-avatar.png`            | 1:1   | Brand avatar / Falar com especialista |

## Componentes que referenciam estas imagens

- `components/hero.tsx` → `/character/v2-hero.png`
- `components/use-cases.tsx` → `/character/v3-agencia.png`, `v4-consultoria.png`, `v5-saas-b2b.png`, `v6-pme-b2b.png`
- `components/cta.tsx` → `/character/v7-cta-calendar.png`

## Regerar variações

Sempre via davinci.ai com o char-sheet base como referência. Manter consistência: estilo Pixar/Disney 3D, paleta navy + orange `#F97316`, war room dark, lapel pin orange. Ver memory `project_fetcherz_character.md` pra prompt-base.
