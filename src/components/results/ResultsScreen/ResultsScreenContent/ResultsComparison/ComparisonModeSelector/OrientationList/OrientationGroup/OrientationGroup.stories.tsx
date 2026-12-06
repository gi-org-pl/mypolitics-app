import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { createOrientation } from "@/utils/vitest/createOrientation";

import { OrientationGroup } from "./OrientationGroup";

// Orientations with falling agreement; the last ones answer less than 80%.
const toEntries = (count: number) =>
  Array.from({ length: count }, (_, index) => ({
    orientation: createOrientation(`o${index}`, `Orientacja ${index + 1}`, {
      color: "#9b59b6",
    }),
    score: 80 - index * 7,
    coverage:
      index > 3
        ? { answered: 40, total: 102, share: 40 / 102 }
        : { answered: 100, total: 102, share: 100 / 102 },
  }));

const meta = {
  title: "Results/ResultsComparison/ComparisonModeSelector/OrientationGroup",
  component: OrientationGroup,
  args: {
    type: "ideology",
    entries: toEntries(3),
    isSearching: false,
    onPick: fn(),
  },
} satisfies Meta<typeof OrientationGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Few: Story = {};

// More than four: the rest behind "Pokaż wszystkie".
export const Many: Story = {
  args: { entries: toEntries(7) },
};
