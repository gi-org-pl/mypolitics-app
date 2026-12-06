import type { Meta, StoryObj } from "@storybook/react-vite";

import myPoliticsBackground from "@/assets/images/home/quiz-card-mypolitics.webp";

import { QuizCardImage } from "./QuizCardImage";

// The picture strip of a quiz card, alone. Below the wide breakpoint (48rem)
// every story shows the picture; from it up, the ones hidden on wide screens
// show nothing.
const meta = {
  title: "Quiz/QuizCardImage",
  component: QuizCardImage,
  args: {
    url: myPoliticsBackground,
    isTall: false,
    isHiddenOnWideScreen: false,
  },
} satisfies Meta<typeof QuizCardImage>;

export default meta;

type Story = StoryObj<typeof meta>;

// A card further down the page: loaded lazily.
export const Default: Story = {};

export const Tall: Story = {
  args: { isTall: true },
};

// The featured card on a phone: loaded at once and first.
export const Priority: Story = {
  args: { isPriority: true },
};

// The featured card, whose picture a wide screen hides: wide screens are given
// an empty source, so they do not download it.
export const PriorityHiddenOnWideScreen: Story = {
  args: { isPriority: true, isHiddenOnWideScreen: true },
};
