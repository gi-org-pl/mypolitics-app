import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { EditorLandingModules } from "./EditorLandingModules";

const meta = {
  title: "EditorLanding/EditorLandingModules",
  component: EditorLandingModules,
  parameters: { viewport: { options: INITIAL_VIEWPORTS } },
} satisfies Meta<typeof EditorLandingModules>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
