import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { fn } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { QuizCard } from "@/components/shared/QuizCard/QuizCard";
import { QuizGridSkeleton } from "@/components/shared/QuizGridSkeleton/QuizGridSkeleton";
import { useArrival } from "@/utils/motion/useArrival.fixtures";
import { QUIZ_CATALOGUE } from "@/utils/vitest/quizCatalogue.fixtures";

import { QuizListPlaceholder } from "./QuizListPlaceholder";

const meta = {
  title: "Shared/QuizListPlaceholder",
  component: QuizListPlaceholder,
  // The card is a link, which needs a router; the decorator adds nothing
  // visible.
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  parameters: {
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: {
    status: "loading",
    skeleton: <QuizGridSkeleton count={1} phoneLayout="tile" />,
    children: <QuizCard quiz={QUIZ_CATALOGUE[0]} />,
    onRetry: fn(),
  },
} satisfies Meta<typeof QuizListPlaceholder>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Loading: Story = {};

export const Ready: Story = { args: { status: "ready" } };

export const Failed: Story = { args: { status: "failed" } };

export const FailedPhone: Story = {
  args: { status: "failed" },
  globals: { viewport: { value: "iphone6" } },
};

// The quizzes come a moment after the story opens.
export const Arriving: Story = {
  render: (args) => {
    const isLoading = useArrival();

    return (
      <QuizListPlaceholder {...args} status={isLoading ? "loading" : "ready"} />
    );
  },
};
