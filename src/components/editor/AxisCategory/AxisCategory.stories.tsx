import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { fn, userEvent, within } from "storybook/test";

import { AxisCategory } from "./AxisCategory";
import type { AxisCategoryValue } from "./AxisCategory.types";

const CATEGORIES = [
  { id: "transport", name: "Transport" },
  { id: "finance", name: "Finanse" },
  { id: "local", name: "Samorząd" },
];

const meta = {
  title: "Editor/AxisCategory",
  component: AxisCategory,
  args: {
    categories: CATEGORIES,
    value: { categoryId: "transport", groupLead: false },
    onChange: fn(),
  },
  // The story keeps the value, so picking in the menu shows the result.
  render: function Render(args) {
    const [value, setValue] = useState<AxisCategoryValue>(args.value);

    return (
      <AxisCategory
        {...args}
        value={value}
        onChange={(next) => {
          setValue(next);
          args.onChange(next);
        }}
      />
    );
  },
} satisfies Meta<typeof AxisCategory>;

export default meta;

type Story = StoryObj<typeof meta>;

const openMenu: Story["play"] = async ({ canvasElement }) => {
  await userEvent.click(within(canvasElement).getByRole("button"));
};

export const NoCategory: Story = {
  args: { value: { categoryId: null, groupLead: false } },
};

export const Category: Story = {};

export const GroupLead: Story = {
  args: { value: { categoryId: "transport", groupLead: true } },
  play: openMenu,
};

export const MenuOpen: Story = { play: openMenu };

export const NoCategoryMenuOpen: Story = {
  args: { value: { categoryId: null, groupLead: false } },
  play: openMenu,
};

export const LongNames: Story = {
  args: {
    categories: [
      {
        id: "long",
        name: "Transport publiczny, drogi rowerowe i parkowanie w centrum miasta",
      },
      ...CATEGORIES,
    ],
    value: { categoryId: "long", groupLead: false },
  },
  play: openMenu,
};
