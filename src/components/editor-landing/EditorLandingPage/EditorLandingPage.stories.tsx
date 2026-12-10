import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import {
  EDITOR_LANDING_CREATORS,
  EDITOR_LANDING_GENERAL,
  EDITOR_LANDING_ORGANISATIONS,
  EDITOR_LANDING_TEACHERS,
  EDITOR_LANDING_YOUTH_COUNCILS,
} from "@/constants/editor-landing";
import { AuthDialogContext } from "@/utils/auth/authDialogContext";

import { EditorLandingPage } from "./EditorLandingPage";

// The page asks the root's dialog for an account before a new quiz; here
// nothing is asked.
const meta = {
  title: "EditorLanding/EditorLandingPage",
  component: EditorLandingPage,
  decorators: [
    (Story) => (
      <AuthDialogContext value={() => () => undefined}>
        <MemoryRouter>
          <Story />
        </MemoryRouter>
      </AuthDialogContext>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: { persona: EDITOR_LANDING_GENERAL },
} satisfies Meta<typeof EditorLandingPage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const General: Story = {};

export const Organisations: Story = {
  args: { persona: EDITOR_LANDING_ORGANISATIONS },
};

export const Creators: Story = { args: { persona: EDITOR_LANDING_CREATORS } };

export const YouthCouncils: Story = {
  args: { persona: EDITOR_LANDING_YOUTH_COUNCILS },
};

export const Teachers: Story = { args: { persona: EDITOR_LANDING_TEACHERS } };

export const TeachersPhone: Story = {
  args: { persona: EDITOR_LANDING_TEACHERS },
  globals: { viewport: { value: "iphone6" } },
};
