import type { Meta, StoryObj } from "@storybook/react-vite";

import { createMessage } from "@/utils/vitest/createMessage";

import { InfoCards } from "./InfoCards";

const ITEMS = [
  [
    "lesson",
    "recipients",
    "Na lekcji WOS",
    "45 minut: quiz, omówienie wyników i karta pracy.",
  ],
  [
    "council",
    "purpose",
    "W samorządzie uczniowskim",
    "Debata albo dzień tematyczny.",
  ],
  ["youth", "rights", "W radzie młodzieżowej", "Przed konsultacjami z gminą."],
  ["ngo", "service", "W organizacji", "Diagnoza, warsztat i ewaluacja."],
] as const;

const meta = {
  title: "Edu/InfoCards",
  component: InfoCards,
  args: {
    heading: "Zastosowania",
    items: ITEMS.map(([id, icon, heading, text]) => ({
      id,
      icon,
      heading: createMessage(heading),
      text: createMessage(text),
    })),
  },
} satisfies Meta<typeof InfoCards>;

export default meta;

type Story = StoryObj<typeof meta>;

export const ThreeColumns: Story = {};

export const TwoColumns: Story = { args: { columns: 2 } };

export const Bare: Story = { args: { isBare: true } };
