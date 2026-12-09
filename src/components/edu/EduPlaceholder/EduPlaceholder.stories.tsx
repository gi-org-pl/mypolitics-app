import type { Meta, StoryObj } from "@storybook/react-vite";

import { EduPlaceholder } from "./EduPlaceholder";

const meta = {
  title: "Edu/EduPlaceholder",
  component: EduPlaceholder,
  args: {
    title: "Plakat edukacyjny",
    note: "Do zaprojektowania przez grafika - treść plakatu jest w przygotowaniu.",
  },
} satisfies Meta<typeof EduPlaceholder>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
