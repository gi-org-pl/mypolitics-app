import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn, userEvent, within } from "storybook/test";

import { SymbolPicker } from "./SymbolPicker";

const meta = {
  title: "Editor/SymbolPicker",
  component: SymbolPicker,
  args: {
    name: "Niskie podatki",
    value: "coin",
    onChange: fn(),
  },
} satisfies Meta<typeof SymbolPicker>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Searching: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.type(within(canvasElement).getByRole("searchbox"), "flaga");
  },
};

export const Category: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", { name: "Wartości" }),
    );
  },
};

// The symbols of other orientations of the sample quiz are faded.
export const UsedSymbols: Story = {
  args: { usedSymbols: ["chart", "scales", "bicycle", "eu", "house"] },
};
