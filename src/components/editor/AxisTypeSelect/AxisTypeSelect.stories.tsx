import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, within } from "storybook/test";

import { AxisTypeSelect } from "./AxisTypeSelect";

const meta = {
  title: "Editor/AxisTypeSelect",
  component: AxisTypeSelect,
  args: { value: "regular", onChange: () => undefined },
} satisfies Meta<typeof AxisTypeSelect>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Regular: Story = {};

export const CompassHorizontal: Story = { args: { value: "compass_x" } };

export const CompassVertical: Story = { args: { value: "compass_y" } };

export const Disabled: Story = { args: { isDisabled: true } };

// The tooltip of the focused kind.
export const Tooltip: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.tab();
    await userEvent.keyboard("{ArrowRight}");
    within(canvasElement).getByRole("radio", { name: "Pozioma w kompasie" });
  },
};
