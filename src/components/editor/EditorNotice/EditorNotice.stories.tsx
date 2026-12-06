import type { Meta, StoryObj } from "@storybook/react-vite";

import { EditorNotice } from "./EditorNotice";

const meta = {
  title: "Editor/EditorNotice",
  component: EditorNotice,
  args: { children: "Brakuje: wybierz osie" },
} satisfies Meta<typeof EditorNotice>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const LongText: Story = {
  args: {
    children:
      "Brakuje: wybierz oś poziomą i pionową kompasu, żeby moduł miał co pokazać",
  },
};
