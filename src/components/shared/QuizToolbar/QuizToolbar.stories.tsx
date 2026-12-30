import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { fn, userEvent, within } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { DEFAULT_QUIZ_FILTERS } from "@/constants/quiz-filters";
import { QUIZ_LIST_HEADING_CLASS_NAME } from "@/constants/quiz-list";
import type { QuizFilters } from "@/types/quiz-filters";

import { QuizToolbar } from "./QuizToolbar";
import type { QuizToolbarProps } from "./QuizToolbar.types";

// The counts of the catalogue of 13 quizzes.
const COUNTS = {
  resultKinds: { identity: 2, ideology: 11, party: 8, candidate: 1 },
  tags: {
    elections: 4,
    "european-union": 1,
    "local-government": 1,
    economy: 4,
    society: 5,
    worldview: 3,
    world: 1,
    history: 2,
    philosophy: 1,
    culture: 1,
    entertainment: 3,
  },
  lengths: { short: 6, medium: 5, long: 2 },
};

// The toolbar keeps no state: the story keeps the filters, so that every
// control can be tried.
const ToolbarWithState = ({
  filters,
  onChange,
  ...props
}: QuizToolbarProps) => {
  const [current, setCurrent] = useState<QuizFilters>(filters);

  return (
    <QuizToolbar
      {...props}
      filters={current}
      onChange={(change) => {
        setCurrent((previous) => ({ ...previous, ...change }));
        onChange(change);
      }}
    />
  );
};

const meta = {
  title: "Shared/QuizToolbar",
  component: QuizToolbar,
  render: (args) => <ToolbarWithState {...args} />,
  parameters: {
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: {
    filters: DEFAULT_QUIZ_FILTERS,
    counts: COUNTS,
    resultCount: 13,
    children: <h2 className={QUIZ_LIST_HEADING_CLASS_NAME}>Quizy</h2>,
    onChange: fn(),
  },
} satisfies Meta<typeof QuizToolbar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithActiveFilters: Story = {
  args: {
    filters: {
      ...DEFAULT_QUIZ_FILTERS,
      query: "lata",
      resultKinds: ["identity"],
      tags: ["history"],
    },
    resultCount: 2,
  },
};

export const MenuOpen: Story = {
  args: {
    filters: { ...DEFAULT_QUIZ_FILTERS, resultKinds: ["identity"] },
    resultCount: 2,
  },
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", { name: /^Wynik/ }),
    );
  },
};

// Before the quizzes are read there is nothing to count: every topic takes
// its place, and the options have no counts.
export const WithoutCounts: Story = {
  args: { counts: undefined, resultCount: 0 },
};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};

export const PhoneWithActiveFilter: Story = {
  args: WithActiveFilters.args,
  globals: { viewport: { value: "iphone6" } },
};

export const PhoneSheet: Story = {
  args: MenuOpen.args,
  globals: { viewport: { value: "iphone6" } },
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", { name: /^Filtry/ }),
    );
  },
};
