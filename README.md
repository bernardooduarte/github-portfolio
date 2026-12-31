# Portfólio

Página com meus projetos em destaque, feita com React, TypeScript, Material UI e Vite. O card de projeto é documentado e testado no Storybook.

```bash
npm ci
npm run dev                       # página
npm run storybook                 # componentes
npx playwright install chromium   # uma vez, antes dos testes
npm test                          # testa os cards no navegador, com checagem de acessibilidade
npm run lint
npm run build
```

Para trocar os projetos, edite `src/projects.ts`.

| Caminho | Conteúdo |
| --- | --- |
| `src/projects.ts` | Dados dos projetos |
| `src/App.tsx` | Página |
| `src/components/ProjectCard.tsx` | Card de projeto |
| `src/components/ProjectCard.stories.tsx` | Variações e testes do card |
