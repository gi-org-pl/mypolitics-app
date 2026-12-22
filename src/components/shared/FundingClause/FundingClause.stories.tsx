import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { FundingClause } from "./FundingClause";

const meta = {
  title: "Shared/FundingClause",
  component: FundingClause,
  parameters: { viewport: { options: INITIAL_VIEWPORTS } },
} satisfies Meta<typeof FundingClause>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Desktop: Story = {};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
