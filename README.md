# Portfolio GitHub (Material UI + Storybook)

Aplicação de portfólio pessoal desenvolvida com React, TypeScript e Vite, usando Material UI para a interface principal e Storybook para documentar e visualizar componentes de forma isolada.

## Visão geral

O projeto exibe uma página de portfólio com:

- avatar do perfil do GitHub
- apresentação pessoal com chamada para o repositório principal
- cards com projetos destacados
- links externos para projetos e perfil GitHub

Além da aplicação principal, o repositório inclui componentes reutilizáveis com stories para facilitar desenvolvimento, documentação e validação visual no Storybook.

## Tecnologias

- React 19
- TypeScript
- Vite
- Material UI
- Storybook

## Estrutura principal

- `src/App.tsx`: página principal do portfólio
- `src/components/ProjectCard.tsx`: card reutilizável para projetos
- `src/components/ProjectCard.stories.tsx`: story do componente de projeto
- `src/stories/`: exemplos e componentes base usados pelo Storybook

## Como executar

### Instalação

```bash
npm install
```

### Aplicação

```bash
npm run dev
```

### Build de produção

```bash
npm run build
```

### Visualização local da build

```bash
npm run preview
```

## Storybook

Para abrir o ambiente de documentação dos componentes:

```bash
npm run storybook
```

Para gerar a versão estática do Storybook:

```bash
npm run build-storybook
```

## Scripts disponíveis

- `npm run dev`: inicia a aplicação em modo desenvolvimento
- `npm run build`: gera a build de produção
- `npm run preview`: serve a build localmente
- `npm run lint`: executa a análise estática do código
- `npm run storybook`: inicia o Storybook em modo desenvolvimento
- `npm run build-storybook`: gera a build estática do Storybook

## Conteúdo exibido

O layout principal apresenta o nome do autor, uma breve descrição do portfólio e uma lista de projetos em destaque, cada um com título, descrição e link externo.

## Observação

Os textos, avatar e links da aplicação estão configurados para o perfil de Bernardo Duarte e podem ser ajustados diretamente em `src/App.tsx`.
