import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { AdminLoadError } from "./AdminLoadError";

const meta: Meta<typeof AdminLoadError> = {
  title: "Admin/AdminLoadError",
  component: AdminLoadError,
  args: { onRetry: fn() },
};

export default meta;

export const Default: StoryObj<typeof AdminLoadError> = {};
