import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { userEvent, within } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { createSampleQuiz } from "@/utils/quiz-draft/sampleQuiz";

import { EditorPreview } from "./EditorPreview";

const SAMPLE = createSampleQuiz();

const meta = {
  title: "Editor/EditorPreview",
  component: EditorPreview,
  args: { draft: SAMPLE, tab: "questions" },
  decorators: [
    (Story) => (
      <MemoryRouter initialEntries={[`/editor/${SAMPLE.id}/try`]}>
        <Story />
      </MemoryRouter>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    viewport: { options: INITIAL_VIEWPORTS },
  },
} satisfies Meta<typeof EditorPreview>;

export default meta;

type Story = StoryObj<typeof meta>;

// The questionnaire at its start: the sample quiz has categories, so the
// taker first picks the ones that matter to them.
export const Questionnaire: Story = {};

// The result of the answers so far, after "Pokaż wyniki".
export const Result: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(
      await within(canvasElement).findByRole("button", {
        name: "Pokaż wyniki",
      }),
    );
  },
};

// A draft without result modules: nothing to draw, a way to Wyniki.
export const NoResultModules: Story = {
  args: { draft: { ...SAMPLE, resultModules: [] } },
  play: Result.play,
};

export const Phone: Story = {
  globals: { viewport: { value: "iphone12" } },
};
