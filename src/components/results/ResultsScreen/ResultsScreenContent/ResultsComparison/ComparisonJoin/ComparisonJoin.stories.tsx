import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";

import { ComparisonJoin } from "./ComparisonJoin";

const meta = {
  title: "Results/ResultsComparison/ComparisonJoin",
  component: ComparisonJoin,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  args: {
    ownPath: "/results/own?compare=own.a.b",
    quizPath: "/surveys/mypolitics?compare=a.b",
  },
} satisfies Meta<typeof ComparisonJoin>;

export default meta;

type Story = StoryObj<typeof meta>;

export const WithOwnResult: Story = {};

export const WithoutOwnResult: Story = {
  args: { ownPath: undefined },
};
