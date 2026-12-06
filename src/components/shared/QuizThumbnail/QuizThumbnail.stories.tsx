import type { Meta, StoryObj } from "@storybook/react-vite";

import { getCatalogueQuiz } from "@/utils/quiz-catalogue/getCatalogueQuiz";

import { QuizThumbnail } from "./QuizThumbnail";

const quiz = getCatalogueQuiz("filozoficzny");

const meta = {
  title: "Shared/QuizThumbnail",
  component: QuizThumbnail,
  args: {
    slug: quiz?.slug ?? "filozoficzny",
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
