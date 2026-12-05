import type { Meta, StoryObj } from "@storybook/react-vite";

import { ManualLink } from "./ManualLink";

const meta = {
  title: "Results/ResultsComparison/ManualLink",
  component: ManualLink,
  args: {
    link: "https://mypolitics.pl/results/3f0c2a52-6f7b-4d53-9a55-0d5f1b9f3c11?porownaj=3f0c2a52-6f7b-4d53-9a55-0d5f1b9f3c11.5218cde2-beac-4234-a0a7-c72f46e979a8",
  },
} satisfies Meta<typeof ManualLink>;

export default meta;

type Story = StoryObj<typeof meta>;

export const TwoPeople: Story = {};

export const SixPeople: Story = {
  args: {
    link: `https://mypolitics.pl/results/3f0c2a52-6f7b-4d53-9a55-0d5f1b9f3c11?porownaj=${Array.from(
      { length: 6 },
      () => "3f0c2a52-6f7b-4d53-9a55-0d5f1b9f3c11",
    ).join(".")}`,
  },
};
