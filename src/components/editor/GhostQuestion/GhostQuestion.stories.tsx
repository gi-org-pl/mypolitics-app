import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn, userEvent, within } from "storybook/test";

import { GhostQuestion } from "./GhostQuestion";

const CATEGORIES = [
  { id: "transport", name: "Transport" },
  { id: "finance", name: "Finanse" },
  { id: "local", name: "Samorząd" },
];

const meta = {
  title: "Editor/GhostQuestion",
  component: GhostQuestion,
  args: {
    number: 7,
    categories: CATEGORIES,
    filterCategoryId: null,
    onCreate: fn(),
  },
} satisfies Meta<typeof GhostQuestion>;

export default meta;

type Story = StoryObj<typeof meta>;

// Last in the list of a quiz that has questions.
export const Outline: Story = {};

// The only card of a quiz without questions or categories.
export const EmptyQuiz: Story = {
  args: { number: 1, categories: [] },
};

// The list is filtered by a category: the new question goes there.
export const FilteredByCategory: Story = {
  args: { filterCategoryId: "finance" },
};

export const LongCategoryName: Story = {
  args: {
    categories: [
      {
        id: "long",
        name: "Gospodarka, podatki i finanse publiczne samorządów oraz państwa",
      },
    ],
    filterCategoryId: "long",
  },
};

export const CategoryMenuOpen: Story = {
  args: { filterCategoryId: "finance" },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button"));
  },
};

export const Focused: Story = {
  play: async ({ canvasElement }) => {
    within(canvasElement).getByRole("textbox").focus();
  },
};
