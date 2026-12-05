import type { Meta, StoryObj } from "@storybook/react-vite";

import { QuizLearnStage } from "./QuizLearnStage";

const meta = {
  title: "Quiz/QuizLearnStage",
  component: QuizLearnStage,
  args: { label: "Ilustracja", children: null },
} satisfies Meta<typeof QuizLearnStage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
