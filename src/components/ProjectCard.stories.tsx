import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { projects } from "../projects";
import { ProjectCard } from "./ProjectCard";

const meta = {
  title: "Components/ProjectCard",
  component: ProjectCard,
  tags: ["autodocs"],
  args: projects[0],
} satisfies Meta<typeof ProjectCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, args }) => {
    await expect(canvas.getByRole("heading", { name: args.title })).toBeVisible();
    await expect(canvas.getByRole("link")).toHaveAttribute("href", args.link);
  },
};

export const TextoLongo: Story = {
  args: {
    description: "Uma descrição longa, para conferir a quebra de linha e a altura do card. ".repeat(4),
    stack: ["TypeScript", "React", "Playwright", "Docker", "PostgreSQL", "GitHub Actions"],
  },
};
