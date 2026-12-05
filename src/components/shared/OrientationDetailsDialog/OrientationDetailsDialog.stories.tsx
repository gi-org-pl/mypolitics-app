import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { OrientationDetailsDialog } from "./OrientationDetailsDialog";

const meta = {
  title: "Shared/OrientationDetailsDialog",
  component: OrientationDetailsDialog,
  args: {
    orientation: {
      id: "green",
      type: "identity",
      name: "Zielony postępowiec",
      color: "#4eb96f",
    },
    details: {
      name: "Zielony postępowiec",
      slogan: "Przyroda przede wszystkim",
      text: "Stawia ochronę klimatu i przyrody na pierwszym miejscu.\nW gospodarce szuka równowagi między rynkiem a państwem.",
    },
    isOpen: true,
    onClose: fn(),
  },
} satisfies Meta<typeof OrientationDetailsDialog>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Full: Story = {};

export const WithCompare: Story = {
  args: {
    orientation: {
      id: "greens",
      type: "party",
      name: "Zieloni",
      color: "#249668",
    },
    details: {
      name: "Zieloni",
      text: "Partia, która stawia na klimat i prawa człowieka.",
      websiteUrl: "https://example.com",
    },
    onCompare: fn(),
  },
};

export const DescriptionOnly: Story = {
  args: {
    details: {
      name: "Zielony postępowiec",
      text: "Stawia ochronę klimatu i przyrody na pierwszym miejscu.",
    },
  },
};
