import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn, userEvent, within } from "storybook/test";

import { IconPicker } from "./IconPicker";

const meta = {
  title: "Editor/IconPicker",
  component: IconPicker,
  args: {
    name: "Pacyfizm",
    color: "#4c75b2",
    value: "fa-peace",
    onChange: fn(),
  },
} satisfies Meta<typeof IconPicker>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

// An English word finds the icon too.
export const Searching: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.type(within(canvasElement).getByRole("searchbox"), "tree");
  },
};

export const Group: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", { name: "Natura i klimat" }),
    );
  },
};

// On a light colour the icons are drawn dark, as in the results.
export const LightColor: Story = {
  args: { name: "Liberalizm", color: "#fff176", value: "fa-feather-pointed" },
};

// The icons of other orientations of the quiz are faded.
export const UsedIcons: Story = {
  args: { usedIcons: ["fa-dove", "fa-hand-peace", "fa-scale-balanced"] },
};
