import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { FilterChips } from "./FilterChips";

const meta = {
  title: "Shared/FilterChips",
  component: FilterChips,
  args: {
    label: "Kategoria symbolu",
    chips: [
      { id: "politics", label: "Polityka i państwo" },
      { id: "values", label: "Wartości" },
      { id: "society", label: "Społeczeństwo i praca" },
      { id: "nature", label: "Natura, klimat, transport" },
    ],
    onChange: fn(),
  },
} satisfies Meta<typeof FilterChips>;

export default meta;

type Story = StoryObj<typeof meta>;

export const AllPressed: Story = {};

export const ChipPressed: Story = { args: { value: "values" } };
