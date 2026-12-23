import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { FUNDING_MARKS } from "@/constants/funding";

import { FundingMarks } from "./FundingMarks";

const meta = {
  title: "Shared/FundingMarks",
  component: FundingMarks,
  parameters: { viewport: { options: INITIAL_VIEWPORTS } },
} satisfies Meta<typeof FundingMarks>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Desktop: Story = {};

export const CivicOrganisations: Story = {
  args: { marks: FUNDING_MARKS.proo },
};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
