# TáxiMídia: website

Site público de [taximidia.ao](https://www.taximidia.ao/). React + Vite, com a página pré-gerada em HTML no build.

```bash
npm install
npm run dev
npm run build
```

O build sai em `dist/`. Na Cloudflare Pages: comando `npm run build`, pasta `dist`.

## Antes de publicar

- Preencher o WhatsApp ou o e-mail em `src/config.ts`. Sem isso, o formulário fica desactivado e o build avisa.

## Componentes

Usamos [shadcn/ui](https://ui.shadcn.com/docs/components). Para juntar um componente:

```bash
npx shadcn@latest add card
```

O código fica em `src/components/ui/` e é nosso para alterar.

## Onde mudar o conteúdo

| O quê | Ficheiro |
|---|---|
| Cores do tema (preto, âmbar, azul) | `src/index.css` |
| Logótipo e menu | `src/Header.tsx` |
| Passos, perguntas frequentes, medição, frotas | `src/App.tsx` |
| Texto do topo | `src/Hero.tsx` |
| Simulador do painel (modal) | `src/Simulator.tsx` |
| Exemplos por hora do dia | `src/Day.tsx` |
| Zonas e horas | `src/Planner.tsx` |
| Datas do ano (rever todos os anos) | `src/Moments.tsx` |
