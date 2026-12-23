import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn, screen, userEvent } from "storybook/test";

import { DEFAULT_COMPASS_QUADRANTS } from "@/constants/results";
import type { ResolvedNolanContributions } from "@/types/results";
import {
  NOTHING_MOVED,
  RESULT_CONTRIBUTIONS,
  RESULT_REGION,
  RESULT_WITH_REGION,
} from "@/utils/compass/contributions/resolvedContributions.fixtures";
import { getNolanPosition } from "@/utils/results/getNolanPosition";

import { ContributionsDialog } from "./ContributionsDialog";

const LONG_NAME = "Światopogląd, obyczaje i życie codzienne";

const withLongNames: ResolvedNolanContributions = {
  ...RESULT_CONTRIBUTIONS,
  arrows: RESULT_CONTRIBUTIONS.arrows.map((arrow, index) =>
    index === 0 ? { ...arrow, categoryName: LONG_NAME } : arrow,
  ),
};

const { topLeft, topRight, bottomLeft, bottomRight } =
  DEFAULT_COMPASS_QUADRANTS;

const NAMED_QUADRANTS = {
  topLeft: { ...topLeft, names: { moderate: "Miasto kompaktowe" } },
  topRight: { ...topRight, names: { moderate: "Metropolia" } },
  bottomLeft: { ...bottomLeft, names: { moderate: "Miasto ogród" } },
  bottomRight: { ...bottomRight, names: { moderate: "Przedmieścia" } },
};

const meta = {
  title: "Results/NolanChart/ContributionsDialog",
  component: ContributionsDialog,
  args: {
    contributions: RESULT_CONTRIBUTIONS,
    horizontalName: "gospodarczo",
    verticalName: "światopoglądowo",
    position: getNolanPosition({ start: 55, end: 45 }, { start: 59, end: 41 }),
    quadrants: NAMED_QUADRANTS,
    centreName: "Złoty środek",
    isOpen: true,
    onClose: fn(),
  },
} satisfies Meta<typeof ContributionsDialog>;

export default meta;

type Story = StoryObj<typeof meta>;

// A real result of the identity quiz near the centre.
export const Result: Story = {};

export const WithDescription: Story = {
  args: {
    note: "Kompas składa się z dwóch osi: gospodarczej i światopoglądowej. Każda odpowiedź przesuwa punkt o tyle, ile waży jej pytanie.",
  },
};

export const WithRegion: Story = {
  args: { contributions: RESULT_WITH_REGION, region: RESULT_REGION },
};

// A quiz that names no place of its compass.
export const WithoutNames: Story = {
  args: { quadrants: DEFAULT_COMPASS_QUADRANTS, centreName: undefined },
};

export const LongName: Story = { args: { contributions: withLongNames } };

export const OneLeftOut: Story = {
  play: async () => {
    await userEvent.click(
      await screen.findByRole("switch", { name: "Gospodarka" }),
    );
  },
};

// A result whose compass questions were all skipped.
export const NothingMoved: Story = {
  args: { contributions: NOTHING_MOVED, position: null },
};
