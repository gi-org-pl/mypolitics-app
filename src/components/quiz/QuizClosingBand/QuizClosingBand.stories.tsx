import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { HOME_CLOSING_SLUG, HOME_HERO_COLORS } from "@/constants/home";

import { QuizStartLink } from "../QuizStartLink/QuizStartLink";
import { QuizClosingBand } from "./QuizClosingBand";

const meta = {
  title: "Quiz/QuizClosingBand",
  component: QuizClosingBand,
  // The action is a link and needs a router; the decorator adds nothing
  // visible.
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: {
    slug: "qt-2025",
    colors: ["#945BA4", "#4EB96F", "#0092B8"],
    action: (
      <QuizStartLink
        start={{ type: "survey", slug: "qt-2025" }}
        appearance="light"
      />
    ),
  },
} satisfies Meta<typeof QuizClosingBand>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Desktop: Story = {};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};

// The end of the home page.
export const WithoutAction: Story = {
  args: {
    slug: HOME_CLOSING_SLUG,
    colors: HOME_HERO_COLORS,
    action: undefined,
  },
};
