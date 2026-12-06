import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { CategoryChoice } from "./CategoryChoice";

const meta = {
  title: "Editor/CategoryChoice",
  component: CategoryChoice,
  args: { name: "Transport", isChecked: false, onPick: fn() },
} satisfies Meta<typeof CategoryChoice>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Checked: Story = { args: { isChecked: true } };

export const LongName: Story = {
  args: {
    name: "Gospodarka, podatki i finanse publiczne samorządów oraz państwa",
    isChecked: true,
  },
};
