import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { EditorLandingAudiences } from "./EditorLandingAudiences";

const meta = {
  title: "EditorLanding/EditorLandingAudiences",
  component: EditorLandingAudiences,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  parameters: { viewport: { options: INITIAL_VIEWPORTS } },
} satisfies Meta<typeof EditorLandingAudiences>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
