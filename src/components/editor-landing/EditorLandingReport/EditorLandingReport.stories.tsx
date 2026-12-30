import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { ENERGY_QUIZ, LALKA_QUIZ } from "@/constants/editor-landing-quizzes";
import { getLandingQuizzes } from "@/utils/editor-landing/getLandingQuizzes";

import { EditorLandingReport } from "./EditorLandingReport";

const meta = {
  title: "EditorLanding/EditorLandingReport",
  component: EditorLandingReport,
  parameters: { viewport: { options: INITIAL_VIEWPORTS } },
  args: {
    quiz: getLandingQuizzes([ENERGY_QUIZ]).lead,
    text: "Przygotujemy go dla Ciebie z odpowiedzi Twojej społeczności.",
  },
} satisfies Meta<typeof EditorLandingReport>;

export default meta;

type Story = StoryObj<typeof meta>;

export const General: Story = {};

export const Teachers: Story = {
  args: {
    quiz: getLandingQuizzes([LALKA_QUIZ]).lead,
    text: "Przygotujemy go na początek rozmowy w Twojej klasie.",
  },
};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
