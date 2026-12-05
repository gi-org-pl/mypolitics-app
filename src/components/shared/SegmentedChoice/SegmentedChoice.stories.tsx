import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { SegmentedChoice } from "./SegmentedChoice";

const meta = {
  title: "Shared/SegmentedChoice",
  component: SegmentedChoice,
  args: {
    labelledBy: "segmented-choice-name",
    options: [
      { id: "0.25", label: "¼×" },
      { id: "2/3", label: "⅔×" },
      { id: "1", label: "1×" },
      { id: "2", label: "2×" },
    ],
    value: "2/3",
    onChange: fn(),
  },
  decorators: [
    (Story) => (
      <div className="flex max-w-80 flex-col gap-1.5">
        <span
          id="segmented-choice-name"
          className="text-sm leading-4.5 font-bold text-gi-primary"
        >
          Znaczenie kategorii
        </span>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SegmentedChoice>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Chosen: Story = {};

export const NothingChosen: Story = { args: { value: undefined } };
