import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { FUNDING_MARKS } from "@/constants/funding";

import { FundingSigns } from "./FundingSigns";

const meta = {
  title: "Shared/FundingSigns",
  component: FundingSigns,
  parameters: { viewport: { options: INITIAL_VIEWPORTS } },
  args: { signs: FUNDING_MARKS.proo.signs },
} satisfies Meta<typeof FundingSigns>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Desktop: Story = {};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
