import type { Meta, StoryObj } from "@storybook/react-vite";

import { HomeHeroPlaceholder } from "./HomeHeroPlaceholder";

const meta = {
  title: "Home/HomeHeroPlaceholder",
  component: HomeHeroPlaceholder,
} satisfies Meta<typeof HomeHeroPlaceholder>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
