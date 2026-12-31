export type Project = {
  title: string;
  description: string;
  stack: string[];
  link: string;
};

const repo = (name: string) => `https://github.com/bernardooduarte/${name}`;

export const projects: Project[] = [
  {
    title: "PharmaPrice",
    description:
      "Protótipo do TCC. Busca medicamentos na lista oficial da CMED e mostra o preço máximo ao consumidor por estado.",
    stack: ["Python", "FastAPI", "PostgreSQL", "React"],
    link: repo("pharmaprice"),
  },
  {
    title: "Pulse",
    description:
      "Enquetes com resultado atualizado na tela. Monorepo com arquitetura hexagonal e testes de contrato.",
    stack: ["FastAPI", "Next.js", "Pact"],
    link: repo("pulse"),
  },
  {
    title: "Cognite Query Lab",
    description:
      "Laboratório de estudo que valida e explica consultas de modelagem de dados do Cognite Data Fusion.",
    stack: ["Python", "cognite-sdk"],
    link: repo("cognite-query-lab"),
  },
  {
    title: "Testes E2E full stack",
    description:
      "Playwright contra Next.js, Express e PostgreSQL reais em Docker, com banco limpo a cada teste.",
    stack: ["Playwright", "Docker", "TypeScript"],
    link: repo("fullstack-e2e-playwright-example"),
  },
  {
    title: "Regressão visual",
    description: "Compara telas pixel a pixel no Chromium, no Firefox e no WebKit.",
    stack: ["Playwright", "React"],
    link: repo("visual-regression-lab"),
  },
  {
    title: "Testes de contrato",
    description: "Frontend e API verificados por contrato, com Pact Broker.",
    stack: ["Pact", "Next.js"],
    link: repo("contract-testing-microservices-example"),
  },
];
