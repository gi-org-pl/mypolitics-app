import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { HomeEditorIllustration } from "./HomeEditorIllustration";

const meta = {
  title: "Home/HomeEditorPromo/HomeEditorIllustration",
  component: HomeEditorIllustration,
  parameters: {
    viewport: { options: INITIAL_VIEWPORTS },
  },
} satisfies Meta<typeof HomeEditorIllustration>;

export default meta;

type Story = StoryObj<typeof meta>;

// The loop, playing while it is on screen.
export const Playing: Story = {};

// Each frame of the loop, standing still.
export const Rest: Story = { args: { frame: "rest" } };

export const Lift: Story = { args: { frame: "lift" } };

export const Over: Story = { args: { frame: "over" } };

export const Dropped: Story = { args: { frame: "dropped" } };

export const PhoneOver: Story = {
  args: { frame: "over" },
  globals: { viewport: { value: "mobile1", isRotated: false } },
};
