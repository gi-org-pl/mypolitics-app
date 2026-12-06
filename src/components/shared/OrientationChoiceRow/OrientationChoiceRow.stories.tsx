import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { OrientationChoiceRow } from "./OrientationChoiceRow";

const meta = {
  title: "Shared/OrientationChoiceRow",
  component: OrientationChoiceRow,
  args: {
    orientation: { id: "a", name: "Miasto kierowców", color: "#5C6BC0" },
    type: "checkbox",
    isChecked: false,
    onChange: fn(),
  },
} satisfies Meta<typeof OrientationChoiceRow>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Checkbox: Story = {};

export const CheckboxTicked: Story = { args: { isChecked: true } };

export const Radio: Story = { args: { type: "radio" } };

export const RadioPicked: Story = { args: { type: "radio", isChecked: true } };

export const LongName: Story = {
  args: {
    orientation: {
      id: "b",
      name: "Komitet Obywatelski na rzecz Zrównoważonego Transportu Publicznego",
      color: "#2a9d8f",
    },
    isChecked: true,
  },
};
