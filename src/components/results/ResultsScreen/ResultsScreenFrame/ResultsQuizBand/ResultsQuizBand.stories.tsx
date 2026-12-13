import { msg } from "@lingui/core/macro";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import wyborczyLogo from "@/assets/icons/quiz-logo-wyborczy-2023.svg";

import { ResultsQuizBand } from "./ResultsQuizBand";

const COLORS = ["#945BA4", "#4EB96F", "#0092B8"];

const meta = {
  title: "Results/ResultsQuizBand",
  component: ResultsQuizBand,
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
    seed: "mypolitics",
    colors: COLORS,
    name: "Quiz Tożsamościowy",
    start: { type: "survey", slug: "mypolitics" },
  },
} satisfies Meta<typeof ResultsQuizBand>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithLogo: Story = {
  args: {
    seed: "wyborczy-2023",
    name: "Wyborczy 2023",
    logo: { url: wyborczyLogo, name: msg`Wyborczy 2023` },
    start: { type: "survey", slug: "wyborczy-2023" },
  },
};

// A name of the community that does not fit on one line of a phone.
export const LongName: Story = {
  args: {
    seed: "moj-quiz-o-gospodarce",
    name: "Mój quiz o gospodarce, światopoglądzie i polityce lokalnej",
    start: { type: "survey", slug: "moj-quiz-o-gospodarce" },
  },
};

export const WithoutStart: Story = {
  args: { start: undefined },
};
