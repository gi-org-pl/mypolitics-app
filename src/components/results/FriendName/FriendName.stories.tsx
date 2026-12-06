import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { FriendName } from "./FriendName";

const meta = {
  title: "Results/FriendName",
  component: FriendName,
  args: {
    name: "Znajomy A",
    onRename: fn(),
  },
} satisfies Meta<typeof FriendName>;

export default meta;

type Story = StoryObj<typeof meta>;

export const DefaultName: Story = {};

export const GivenName: Story = {
  args: { name: "Ola" },
};

export const LongName: Story = {
  args: { name: "Kolega z pracy, który zawsze się ze mną nie zgadza" },
};
