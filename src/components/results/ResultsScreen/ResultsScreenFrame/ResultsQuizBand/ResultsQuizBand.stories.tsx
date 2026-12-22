import { msg } from "@lingui/core/macro";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import wyborczyLogo from "@/assets/icons/quiz-logo-wyborczy-2023.svg";

import { noCompassShortResults } from "@/utils/short-results/shortResults.fixtures";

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
    background: { slug: "mypolitics", colors: COLORS },
    name: "Quiz Tożsamościowy",
    start: { type: "survey", slug: "mypolitics" },
    shortResults: noCompassShortResults,
    fileName: "mypolitics.png",
  },
} satisfies Meta<typeof ResultsQuizBand>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithLogo: Story = {
  args: {
    background: { slug: "wyborczy-2023", colors: COLORS },
    name: "Wyborczy 2023",
    logo: { url: wyborczyLogo, name: msg`Wyborczy 2023` },
    start: { type: "survey", slug: "wyborczy-2023" },
  },
};

// A name of the community that does not fit on one line of a phone.
export const LongName: Story = {
  args: {
    background: { slug: "moj-quiz-o-gospodarce", colors: COLORS },
    name: "Mój quiz o gospodarce, światopoglądzie i polityce lokalnej",
    start: { type: "survey", slug: "moj-quiz-o-gospodarce" },
  },
};

// A result the short card has nothing of.
export const WithoutDownload: Story = {
  args: { shortResults: undefined },
};

export const WithoutStart: Story = {
  args: { start: undefined },
};
