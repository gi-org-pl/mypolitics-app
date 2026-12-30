import type { Meta, StoryObj } from "@storybook/react-vite";

import { QUIZ_CATALOGUE } from "@/utils/vitest/quizCatalogue.fixtures";

import { QuizThumbnail } from "./QuizThumbnail";

const quiz = QUIZ_CATALOGUE.find(({ slug }) => slug === "test-filozoficzny");

const meta = {
  title: "Shared/QuizThumbnail",
  component: QuizThumbnail,
  args: {
    slug: quiz?.slug ?? "test-filozoficzny",
    name: "Filozoficzny",
    colors: quiz?.colors ?? [],
    orientations: quiz?.orientations ?? [],
  },
} satisfies Meta<typeof QuizThumbnail>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Row: Story = {};

export const Small: Story = {
  args: { size: "small" },
};

export const NoOrientations: Story = {
  args: { orientations: [] },
};
