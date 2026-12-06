import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { HomeEditorPromo } from "./HomeEditorPromo";

const meta = {
  title: "Home/HomeEditorPromo",
  component: HomeEditorPromo,
  parameters: {
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: { onOpen: fn() },
} satisfies Meta<typeof HomeEditorPromo>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Desktop: Story = {};

export const Phone: Story = {
  globals: { viewport: { value: "mobile1", isRotated: false } },
};
