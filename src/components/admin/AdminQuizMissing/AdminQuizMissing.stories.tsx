import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";

import { AdminQuizMissing } from "./AdminQuizMissing";

const meta: Meta<typeof AdminQuizMissing> = {
  title: "Admin/AdminQuizMissing",
  component: AdminQuizMissing,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
};

export default meta;

export const Default: StoryObj<typeof AdminQuizMissing> = {};
