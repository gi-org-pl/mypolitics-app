import type { Meta, StoryObj } from "@storybook/react-vite";

import { ComparisonMissing } from "./ComparisonMissing";

const meta = {
  title: "Results/ResultsComparison/ComparisonMissing",
  component: ComparisonMissing,
  args: { names: ["Znajomy C"] },
} satisfies Meta<typeof ComparisonMissing>;

export default meta;

type Story = StoryObj<typeof meta>;

export const OnePerson: Story = {};

export const SeveralPeople: Story = {
  args: { names: ["Znajomy B", "Znajomy D", "Ola"] },
};

export const LongName: Story = {
  args: {
    names: ["Koleżanka z pracy, która zawsze głosuje inaczej niż wszyscy"],
  },
};
