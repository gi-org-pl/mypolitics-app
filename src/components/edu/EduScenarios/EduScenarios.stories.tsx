import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { EDU_SCENARIOS } from "@/constants/edu";
import { QUIZ_CATALOGUE } from "@/utils/vitest/quizCatalogue.fixtures";

import { EduScenarios } from "./EduScenarios";

// The educational quizzes and the files are not published yet: the second
// story draws a quiz of the catalogue and example addresses in their place.
const meta = {
  title: "Edu/EduScenarios",
  component: EduScenarios,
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
  args: { cards: EDU_SCENARIOS.map((scenario) => ({ scenario })) },
} satisfies Meta<typeof EduScenarios>;

export default meta;

type Story = StoryObj<typeof meta>;

export const NothingPublished: Story = {};

export const WithQuizzesAndFiles: Story = {
  args: {
    cards: EDU_SCENARIOS.map((scenario) => ({
      scenario,
      quiz: QUIZ_CATALOGUE[6],
      scenarioUrl: "https://assets.mypolitics.pl/mypolitics/edu/scenariusz.pdf",
      worksheetUrl: "https://assets.mypolitics.pl/mypolitics/edu/karta.pdf",
    })),
  },
};

export const Phone: Story = {
  args: WithQuizzesAndFiles.args,
  globals: { viewport: { value: "iphone6" } },
};
