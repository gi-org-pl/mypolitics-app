import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { HOME_PRESS } from "@/constants/home";
import type { HomePressEntry } from "@/types/home";

import { HomePressCard } from "./HomePressCard";

const findEntry = (outlet: string): HomePressEntry => {
  const entry = HOME_PRESS.find((item) => item.outlet === outlet);

  if (!entry) throw new Error(`No publication of ${outlet}`);

  return entry;
};

const meta = {
  title: "Home/HomePress/HomePressCard",
  component: HomePressCard,
  parameters: {
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: { entry: findEntry("Wprost") },
} satisfies Meta<typeof HomePressCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const ShortHeadline: Story = {
  args: { entry: findEntry("Radio Wnet") },
};

export const LongHeadline: Story = {
  args: { entry: findEntry("Nowy Ład") },
};

export const Video: Story = {
  args: { entry: findEntry("Zgrzyt") },
};

export const LongHeadlinePhone: Story = {
  args: { entry: findEntry("TV Republika") },
  globals: { viewport: { value: "iphone5" } },
};
