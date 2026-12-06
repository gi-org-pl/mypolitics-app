import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { QUIZ_CATALOGUE } from "@/constants/quiz-catalogue";

import { QuizOrientationRow } from "./QuizOrientationRow";

const IDENTITY =
  QUIZ_CATALOGUE.find((quiz) => quiz.slug === "mypolitics") ??
  QUIZ_CATALOGUE[0];

const meta = {
  title: "Shared/QuizOrientationRow",
  component: QuizOrientationRow,
  parameters: {
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: {
    orientations: IDENTITY.orientations,
    shift: { offset: 0, isShifting: false, isLit: false },
    base: "#00596D",
    size: "card",
  },
} satisfies Meta<typeof QuizOrientationRow>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Card: Story = {};

export const Band: Story = {
  args: { size: "band" },
};

export const Lit: Story = {
  args: { shift: { offset: 0, isShifting: false, isLit: true } },
};
