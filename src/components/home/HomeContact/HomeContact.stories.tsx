import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { HomeContact } from "./HomeContact";

const meta = {
  title: "Home/HomeContact",
  component: HomeContact,
  parameters: {
    viewport: { options: INITIAL_VIEWPORTS },
  },
} satisfies Meta<typeof HomeContact>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Desktop: Story = {};

export const Phone: Story = {
  globals: { viewport: { value: "iphone5" } },
};
