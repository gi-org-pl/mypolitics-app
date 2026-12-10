import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { PATHS } from "@/constants/paths";

import { HomeEditorPromo } from "./HomeEditorPromo";

const meta = {
  title: "Home/HomeEditorPromo",
  component: HomeEditorPromo,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  parameters: {
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: { to: PATHS.editorLanding },
} satisfies Meta<typeof HomeEditorPromo>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Desktop: Story = {};

export const Phone: Story = {
  globals: { viewport: { value: "mobile1", isRotated: false } },
};
