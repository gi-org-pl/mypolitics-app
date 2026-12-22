import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { ResultsQuizBandDownload } from "./ResultsQuizBandDownload";

const meta = {
  title: "Results/ResultsQuizBandDownload",
  component: ResultsQuizBandDownload,
  decorators: [
    (Story) => (
      <div className="bg-mp-dark-teal p-6">
        <Story />
      </div>
    ),
  ],
  parameters: { viewport: { options: INITIAL_VIEWPORTS } },
  args: { isBusy: false, onDownload: fn() },
} satisfies Meta<typeof ResultsQuizBandDownload>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Busy: Story = { args: { isBusy: true } };
