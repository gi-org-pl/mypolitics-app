import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { PartnersListToggle } from "./PartnersListToggle";

const meta = {
  title: "Home/PartnersList/PartnersListToggle",
  component: PartnersListToggle,
  args: {
    total: 33,
    isExpanded: false,
    controlsIds: "partners media",
    onToggle: fn(),
  },
} satisfies Meta<typeof PartnersListToggle>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Collapsed: Story = {};

export const Expanded: Story = {
  args: { isExpanded: true },
};
