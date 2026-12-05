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
    ownPath: "/results/own?porownaj=own.a.b",
    quizPath: "/quizzes/mypolitics?porownaj=a.b",
  },
} satisfies Meta<typeof ComparisonJoin>;

export default meta;

type Story = StoryObj<typeof meta>;

export const WithOwnResult: Story = {};

export const WithoutOwnResult: Story = {
  args: { ownPath: undefined },
};
