import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { QuizCard } from "@/components/shared/QuizCard/QuizCard";
import { QuizCardSkeleton } from "@/components/shared/QuizCardSkeleton/QuizCardSkeleton";
import { useArrival } from "@/utils/motion/useArrival.fixtures";
import { QUIZ_CATALOGUE } from "@/utils/vitest/quizCatalogue.fixtures";

import { SkeletonSwap } from "./SkeletonSwap";

const meta = {
  title: "Shared/SkeletonSwap",
  component: SkeletonSwap,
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
    isLoading: true,
    skeleton: <QuizCardSkeleton layout="tile" />,
    children: <QuizCard quiz={QUIZ_CATALOGUE[0]} />,
  },
} satisfies Meta<typeof SkeletonSwap>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Loading: Story = {};

export const Ready: Story = { args: { isLoading: false } };

// The card comes a moment after the story opens.
export const Arriving: Story = {
  render: (args) => {
    const isLoading = useArrival();

    return <SkeletonSwap {...args} isLoading={isLoading} />;
  },
};
