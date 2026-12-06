import type { Meta, StoryObj } from "@storybook/react-vite";

import { EditorGrip } from "./EditorGrip";

const meta = {
  title: "Editor/EditorGrip",
  component: EditorGrip,
  args: {
    handleProps: { "aria-label": "Przeciągnij: Transport", ref: () => {} },
  },
} satisfies Meta<typeof EditorGrip>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
