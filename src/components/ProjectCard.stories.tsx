import type { Meta, StoryObj } from "@storybook/react";
import { ProjectCard } from "./ProjectCard";

const meta = {
  title: "Components/ProjectCard",
  component: ProjectCard,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Card para apresentar um projeto com titulo, descricao e link externo. O botao 'Ver GitHub' abre o link em uma nova aba.",
      },
    },
  },
  argTypes: {
    title: {
      control: "text",
      description: "Nome do projeto mostrado no cabecalho do card.",
    },
    description: {
      control: "text",
      description: "Resumo curto do projeto.",
    },
    link: {
      control: "text",
      description:
        "URL externa usada pelo botao 'Ver GitHub', aberta em uma nova aba.",
    },
  },
  args: {
    title: "Meu Projeto",
    description: "Uma descricao curta do projeto.",
    link: "https://github.com/bernardooduarte",
  },
} satisfies Meta<typeof ProjectCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};