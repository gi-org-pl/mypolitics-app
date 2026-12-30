import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { QuizCardSkeleton } from "./QuizCardSkeleton";

const PHONE = { viewport: { value: "iphone6" } };

const meta = {
  title: "Shared/QuizCardSkeleton",
  component: QuizCardSkeleton,
  parameters: {
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: { layout: "tile" },
} satisfies Meta<typeof QuizCardSkeleton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Tile: Story = {};

export const Row: Story = { args: { layout: "row" }, globals: PHONE };

export const Featured: Story = { args: { layout: "featured" } };

export const FeaturedPhone: Story = { ...Featured, globals: PHONE };

export const FeaturedWrappedName: Story = {
  args: { layout: "featured", index: 1 },
  globals: PHONE,
};

export const LongNames: Story = { args: { titleLines: 3, chipCount: 2 } };
