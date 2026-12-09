import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import type { Orientation } from "@/types/orientation";

import type { NolanPole } from "../../../NolanChart.types";
import { NolanSideDialog } from "./NolanSideDialog";

const createOrientation = (
  id: string,
  name: string,
  color: string,
  description?: string,
): Orientation => ({
  id,
  type: "ideology",
  name,
  color,
  description,
  avatar: { kind: "emoji", emoji: "⭐" },
});

const MARKET = createOrientation(
  "market",
  "Wolny rynek",
  "#57bfeb",
  "Rynek reguluje się sam, a państwo mu nie przeszkadza.",
);
const TAXES = createOrientation("taxes", "Niskie podatki", "#8443e9");
const PROPERTY = createOrientation("property", "Własność prywatna", "#36db8b");

const ONE: NolanPole = {
  entry: { orientation: MARKET, value: 21 },
  members: [{ orientation: MARKET, value: 21, pull: 21 }],
};

const SEVERAL: NolanPole = {
  entry: { orientation: MARKET, value: 30 },
  members: [
    { orientation: MARKET, value: 30, pull: 10 },
    { orientation: TAXES, value: 45, pull: 15 },
    { orientation: PROPERTY, value: 15, pull: 5 },
  ],
};

const meta = {
  title: "Results/NolanChart/NolanRows/NolanRow/NolanSideDialog",
  component: NolanSideDialog,
  parameters: {
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: {
    axisName: "gospodarczo",
    pole: ONE,
    side: "end",
    direction: "horizontal",
    isOpen: true,
    onClose: fn(),
  },
} satisfies Meta<typeof NolanSideDialog>;

export default meta;

type Story = StoryObj<typeof meta>;

// A side of one orientation: its score and its influence are the value of
// the side.
export const OneOrientation: Story = {};

export const OneOrientationOnAPhone: Story = {
  globals: { viewport: { value: "iphone12" } },
};

// A side of three orientations: each bar is the taker's own score in its
// orientation, and the tags of influence add up to the side's 30%.
export const SeveralOrientations: Story = {
  args: { pole: SEVERAL, side: "start", direction: "vertical" },
};

export const SeveralOrientationsOnAPhone: Story = {
  args: SeveralOrientations.args,
  globals: { viewport: { value: "iphone12" } },
};

// A side no answer has reached yet.
export const NoResult: Story = {
  args: {
    pole: {
      entry: { orientation: MARKET },
      members: [{ orientation: MARKET }, { orientation: TAXES }],
    },
  },
};
