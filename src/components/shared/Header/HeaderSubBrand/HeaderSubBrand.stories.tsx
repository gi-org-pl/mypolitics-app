import type { Meta, StoryObj } from "@storybook/react-vite";

import { HeaderSubBrand } from "./HeaderSubBrand";

const meta = {
  title: "Shared/Header/HeaderSubBrand",
  component: HeaderSubBrand,
} satisfies Meta<typeof HeaderSubBrand>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
