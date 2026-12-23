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
    // The visible name the choice is labelled by; the choice itself is as
    // wide as the viewport.
    (Story) => (
      <>
        <span
          id="segmented-choice-name"
          className="mb-1.5 block text-sm leading-4.5 font-bold text-gi-primary"
        >
          Znaczenie kategorii
        </span>
        <Story />
      </>
    ),
  ],
} satisfies Meta<typeof SegmentedChoice>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Chosen: Story = {};

export const NothingChosen: Story = { args: { value: undefined } };

export const Disabled: Story = { args: { isDisabled: true } };

export const Busy: Story = { args: { isBusy: true } };

export const Raised: Story = { args: { look: "raised" } };
