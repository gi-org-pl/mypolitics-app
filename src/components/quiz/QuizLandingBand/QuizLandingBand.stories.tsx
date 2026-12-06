import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { QuizLandingBand } from "./QuizLandingBand";

const survey = createSurvey();
const [question] = survey.questions;
const questions = Array.from({ length: 102 }, (_, index) => ({
  ...question,
  id: `q${index}`,
}));
const orientations = [
  ["#945BA4", "Centrowy demokrata"],
  ["#4EB96F", "Zielony postępowiec"],
  ["#0092B8", "Obrońca tradycji"],
].map(([color, name], index) =>
  createOrientation(`o${index}`, name, { type: "identity", color }),
);

const meta = {
  title: "Quiz/QuizLandingBand",
  component: QuizLandingBand,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: {
    slug: "mypolitics",
    start: { type: "survey", slug: "mypolitics" },
    survey: createSurvey({
      name: "Quiz Tożsamościowy",
      questions,
      orientations,
      averageFinishTime: 15,
      totalSolvedSurveys: 397_728,
    }),
  },
} satisfies Meta<typeof QuizLandingBand>;

export default meta;

type Story = StoryObj<typeof meta>;

export const AllFacts: Story = {};

export const WithoutTakers: Story = {
  args: {
    slug: "filozoficzny",
    survey: createSurvey({
      name: "Filozoficzny",
      questions: questions.slice(0, 40),
      averageFinishTime: 10,
    }),
  },
};

export const WithLogo: Story = {
  args: {
    slug: "wyborczy-2023",
    survey: createSurvey({
      name: "Wyborczy 2023",
      questions,
      averageFinishTime: 16,
      totalSolvedSurveys: 40_512,
    }),
  },
};

export const LongName: Story = {
  args: {
    slug: "polskie-lata-90",
    survey: createSurvey({
      name: "Polskie lata 90. - do której partii transformacji byłoby Ci najbliżej",
      questions: questions.slice(0, 60),
      averageFinishTime: 8,
      totalSolvedSurveys: 25_400,
    }),
  },
};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
