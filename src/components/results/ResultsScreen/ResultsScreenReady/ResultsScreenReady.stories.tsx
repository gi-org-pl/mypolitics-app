import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { userEvent, within } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import {
  candidateResults,
  identityResults,
  longCornerNameResults,
  longNamesResults,
  lowMatchResults,
  noMatchResults,
  oneColumnResults,
  weakMatchResults,
} from "../ResultsScreenContent/ResultsScreenContent.fixtures";
import { ResultsScreenReady } from "./ResultsScreenReady";

// `ResultsScreen` reads the result and its quiz from the API, so its stories
// are of what it draws once both are read: a result of a fixture quiz. No
// story makes a request.
const meta = {
  title: "Results/ResultsScreen",
  component: ResultsScreenReady,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    viewport: {
      options: INITIAL_VIEWPORTS,
    },
  },
  args: identityResults,
} satisfies Meta<typeof ResultsScreenReady>;

export default meta;

type Story = StoryObj<typeof meta>;

export const IdentityQuiz: Story = {};

export const CandidateQuiz: Story = {
  args: candidateResults,
};

export const LongCornerName: Story = {
  args: longCornerNameResults,
};

export const NoMatch: Story = {
  args: noMatchResults,
};

// A quiz without a setting of its own, whose closest candidate and president
// are a weak match.
export const WeakMatch: Story = {
  args: weakMatchResults,
};

// The closest identity at 44 %: the quiz names it with a notice of its own,
// and its parties card lists the parties linked to it.
export const LowMatch: Story = {
  args: lowMatchResults,
};

export const LongNames: Story = {
  args: longNamesResults,
};

export const OneColumn: Story = {
  args: oneColumnResults,
};

// The comparison tab, with the download of the picture still in the band.
export const Comparison: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("tab", { name: "Tryb porównania" }),
    );
  },
};

export const Narrow: Story = {
  globals: { viewport: { value: "iphone6" } },
};
