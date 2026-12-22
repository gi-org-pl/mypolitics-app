import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { FUNDING_MARKS } from "@/constants/funding";

import { FundingSentence } from "./FundingSentence";

const meta = {
  title: "Shared/FundingSentence",
  component: FundingSentence,
  parameters: { viewport: { options: INITIAL_VIEWPORTS } },
  args: { marks: FUNDING_MARKS.proo },
} satisfies Meta<typeof FundingSentence>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Desktop: Story = {};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
