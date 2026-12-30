import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { AdminQuizSlugSuggestion } from "./AdminQuizSlugSuggestion";

const meta: Meta<typeof AdminQuizSlugSuggestion> = {
  title: "Admin/AdminQuizSlugSuggestion",
  component: AdminQuizSlugSuggestion,
  args: {
    slug: "jak-oszczedzac-wode-w-miescie",
    isDisabled: false,
    onAdd: fn(),
  },
};

export default meta;

type Story = StoryObj<typeof AdminQuizSlugSuggestion>;

export const Default: Story = {};

// A save running: the offer waits.
export const Saving: Story = { args: { isDisabled: true } };
