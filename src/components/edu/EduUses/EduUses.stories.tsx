import type { Meta, StoryObj } from "@storybook/react-vite";

import { EduUses } from "./EduUses";

const meta = {
  title: "Edu/EduUses",
  component: EduUses,
} satisfies Meta<typeof EduUses>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
