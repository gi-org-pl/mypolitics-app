import type { Meta, StoryObj } from "@storybook/react-vite";

import { SortableQuestions } from "./EditorSortableList.fixtures";

// A list put in order: drag a grip, use the keyboard on it (Space, arrows,
// Space), or press "Wyżej" and "Niżej".
const meta = {
  title: "Editor/EditorSortableList",
  component: SortableQuestions,
} satisfies Meta<typeof SortableQuestions>;

export default meta;

type Story = StoryObj<typeof meta>;

export const ReorderingAList: Story = {};
