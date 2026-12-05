import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { CategoryImportance } from "./CategoryImportance";

const meta = {
  title: "Editor/CategoryImportance",
  component: CategoryImportance,
  args: { value: 1, onChange: fn() },
} satisfies Meta<typeof CategoryImportance>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Quarter: Story = { args: { value: 0.25 } };

export const TwoThirds: Story = { args: { value: 2 / 3 } };

export const One: Story = {};

export const Double: Story = { args: { value: 2 } };

export const ImportedValue: Story = { args: { value: 1.25 } };
