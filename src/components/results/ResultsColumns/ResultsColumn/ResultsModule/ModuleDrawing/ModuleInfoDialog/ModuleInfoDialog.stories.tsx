import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { ModuleInfoDialog } from "./ModuleInfoDialog";

// The explanation of a result module. Fixture text in the source language.
const meta = {
  title: "Results/ModuleInfoDialog",
  component: ModuleInfoDialog,
  args: {
    type: "horizontal_bar",
    title: "Partie",
    isOpen: true,
    onClose: fn(),
  },
} satisfies Meta<typeof ModuleInfoDialog>;

export default meta;

type Story = StoryObj<typeof meta>;

export const AuthorDescription: Story = {
  args: {
    description:
      "W quizie tożsamościowym nie dopasowujemy partii do Twoich wyników według odpowiedzi.",
  },
};

// No description from the author: the glossary's words for the module type.
export const GlossaryText: Story = {};
