import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn, userEvent, within } from "storybook/test";

import { WeightMenu } from "./WeightMenu";

const meta = {
  title: "Editor/WeightMenu",
  component: WeightMenu,
  args: { value: 1, onChange: fn() },
} satisfies Meta<typeof WeightMenu>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Closed: Story = {};

export const Open: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button"));
  },
};

export const ImportedWeight: Story = { args: { value: 6 } };
