import type { Meta, StoryObj } from "@storybook/react-vite";

import { EditorCount } from "./EditorCount";

const meta = {
  title: "Editor/EditorCount",
  component: EditorCount,
  args: { count: 3 },
} satisfies Meta<typeof EditorCount>;

export default meta;

type Story = StoryObj<typeof meta>;

export const One: Story = { args: { count: 1 } };

export const Several: Story = {};

export const Many: Story = { args: { count: 128 } };
