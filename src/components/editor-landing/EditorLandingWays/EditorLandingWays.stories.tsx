import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { userEvent, within } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import {
  EDITOR_LANDING_QUIZZES,
  GENERAL_LANDING_QUIZZES,
} from "@/constants/editor-landing-quizzes";
import { getLandingQuizzes } from "@/utils/editor-landing/getLandingQuizzes";
import { doNothing } from "@/utils/function/doNothing";
import { setMotionPaused } from "@/utils/motion/setMotionPaused";

import { EditorLandingWays } from "./EditorLandingWays";

// The movement is stopped, so a pasted reply is there at once and a picture
// of a story is the same each time.
const meta = {
  title: "EditorLanding/EditorLandingWays",
  component: EditorLandingWays,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  parameters: { viewport: { options: INITIAL_VIEWPORTS } },
  args: {
    quiz: getLandingQuizzes(GENERAL_LANDING_QUIZZES).lead,
    onStart: doNothing,
  },
  beforeEach: () => {
    setMotionPaused(true);

    return () => setMotionPaused(false);
  },
} satisfies Meta<typeof EditorLandingWays>;

export default meta;

type Story = StoryObj<typeof meta>;
type Play = NonNullable<Story["play"]>;

const press = async (canvasElement: HTMLElement, name: string) => {
  await userEvent.click(
    await within(canvasElement).findByRole("button", { name }),
  );
};

const paste: Play = async ({ canvasElement }) => {
  await press(canvasElement, "Wklej odpowiedź AI");
};

const startBlank: Play = async ({ canvasElement }) => {
  await userEvent.click(
    await within(canvasElement).findByRole("radio", { name: /^Samodzielnie/ }),
  );
};

export const WithAi: Story = {};

export const Pasted: Story = { play: paste };

export const Blank: Story = { play: startBlank };

export const BlankWithTitle: Story = {
  play: async (context) => {
    await startBlank(context);
    await press(context.canvasElement, "Dodaj: Tytuł");
  },
};

export const Sent: Story = {
  play: async (context) => {
    await paste(context);
    await press(context.canvasElement, "Wyślij do sprawdzenia");
  },
};

export const Teachers: Story = {
  args: { quiz: getLandingQuizzes(EDITOR_LANDING_QUIZZES.teachers).lead },
  play: paste,
};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
  play: paste,
};
