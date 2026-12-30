import type { Meta, StoryObj } from "@storybook/react-vite";

import { QuizFunding } from "./QuizFunding";

const meta = {
  title: "Quiz/QuizFunding",
  component: QuizFunding,
  parameters: { layout: "fullscreen" },
  args: { tags: ["funding-fm"] },
} satisfies Meta<typeof QuizFunding>;

export default meta;

type Story = StoryObj<typeof meta>;

export const YouthFund: Story = {};

export const TwoProgrammes: Story = {
  args: { tags: ["funding-fm", "funding-proo"] },
};
