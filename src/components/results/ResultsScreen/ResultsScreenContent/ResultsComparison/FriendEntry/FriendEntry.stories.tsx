import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { FRIEND_ID, TAKER_ID } from "../ResultsComparison.fixtures";
import { FriendRefusal } from "../ResultsComparison.types";
import { FriendEntry } from "./FriendEntry";

const meta = {
  title: "Results/ResultsComparison/FriendEntry",
  component: FriendEntry,
  args: {
    resultId: TAKER_ID,
    entry: { friendId: "" },
    onFriendIdChange: fn(),
    onClose: fn(),
  },
} satisfies Meta<typeof FriendEntry>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Empty: Story = {};

export const Fetching: Story = {
  args: { entry: { friendId: FRIEND_ID, requestedId: FRIEND_ID } },
};

export const AlreadyAdded: Story = {
  args: { entry: { friendId: FRIEND_ID, refusal: FriendRefusal.Added } },
};
