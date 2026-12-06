import type { Meta, StoryObj } from "@storybook/react-vite";

import cardQuestionIcon from "@/assets/icons/card-question.svg";
import clockIcon from "@/assets/icons/clock.svg";

import { QuizFactChip } from "./QuizFactChip";

// The chip is white: it is drawn on a quiz's dark picture, so the stories
// use Storybook's dark background (a global, not a wrapper). It is an item
// of a list, which the canvas supplies.
const meta = {
  title: "Shared/QuizFactChip",
  component: QuizFactChip,
  globals: {
    backgrounds: { value: "dark" },
  },
  decorators: [
    (Story) => (
      <ul>
        <Story />
      </ul>
    ),
  ],
  args: { icon: clockIcon, label: "ok. 15 min" },
} satisfies Meta<typeof QuizFactChip>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

// On a light surface: Storybook's light background.
export const Light: Story = {
  args: { tone: "light" },
  globals: {
    backgrounds: { value: "light" },
  },
};

export const ShortLabel: Story = {
  args: {
    icon: cardQuestionIcon,
    label: "102",
    accessibleLabel: "102 pytania",
  },
};
