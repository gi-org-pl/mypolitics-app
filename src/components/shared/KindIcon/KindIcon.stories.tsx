import type { Meta, StoryObj } from "@storybook/react-vite";

import gridIcon from "@/assets/icons/grid.svg";

import { KindIcon } from "./KindIcon";

const meta = {
  title: "Shared/KindIcon",
  component: KindIcon,
  args: { iconUrl: gridIcon },
} satisfies Meta<typeof KindIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
