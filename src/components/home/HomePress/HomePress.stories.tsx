import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, within } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { HOME_PRESS } from "@/constants/home";

import { HomePress } from "./HomePress";

const meta = {
  title: "Home/HomePress",
  component: HomePress,
  parameters: {
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: { entries: HOME_PRESS },
} satisfies Meta<typeof HomePress>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Collapsed: Story = {};

export const Expanded: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", {
        name: "Wszystkie publikacje",
      }),
    );
  },
};

export const Phone: Story = {
  globals: { viewport: { value: "iphone5" } },
};

export const PhoneExpanded: Story = {
  ...Expanded,
  globals: { viewport: { value: "iphone5" } },
};

export const OnlyHighlighted: Story = {
  args: { entries: HOME_PRESS.filter((entry) => entry.isHighlighted) },
};
