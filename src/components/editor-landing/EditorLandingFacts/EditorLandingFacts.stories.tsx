import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { EditorLandingFacts } from "./EditorLandingFacts";

const meta = {
  title: "EditorLanding/EditorLandingFacts",
  component: EditorLandingFacts,
  parameters: { viewport: { options: INITIAL_VIEWPORTS } },
} satisfies Meta<typeof EditorLandingFacts>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
