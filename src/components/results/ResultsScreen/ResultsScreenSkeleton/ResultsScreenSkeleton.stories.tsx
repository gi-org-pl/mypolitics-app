import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { ResultsScreenSkeleton } from "./ResultsScreenSkeleton";

const meta = {
  title: "Results/ResultsScreenSkeleton",
  component: ResultsScreenSkeleton,
  parameters: {
    viewport: {
      options: INITIAL_VIEWPORTS,
    },
  },
} satisfies Meta<typeof ResultsScreenSkeleton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
