import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { OrientationPicker } from "./OrientationPicker";

const GROUPS = [
  {
    id: "organisation",
    label: "Organizacje",
    orientations: [
      { id: "a", name: "Komitet Zielone Miasto", color: "#3E9B5B" },
      { id: "b", name: "Komitet Rozsądny Budżet", color: "#B5523B" },
    ],
  },
  {
    id: "pole",
    label: "Bieguny",
    orientations: [
      { id: "c", name: "Miasto pieszych", color: "#3E9B5B" },
      { id: "d", name: "Miasto kierowców", color: "#5C6BC0" },
    ],
  },
];

const meta = {
  title: "Shared/OrientationPicker",
  component: OrientationPicker,
  args: {
    heading: "Dodaj do",
    targetName: "Zgadzam się",
    groups: GROUPS,
    onDone: fn(),
    onClose: fn(),
  },
} satisfies Meta<typeof OrientationPicker>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Multi: Story = { args: { selectedIds: ["c"] } };

// Three ticked, two of them next to each other: the rows stay apart.
export const SeveralPicked: Story = { args: { selectedIds: ["a", "b", "c"] } };

export const Single: Story = {
  args: {
    mode: "single",
    heading: "Wybierz dla",
    targetName: "Kto decyduje? · prawy koniec",
    selectedIds: ["d"],
  },
};

export const PhoneSheet: Story = {
  args: {
    variant: "sheet",
    targetName: "Transport · Góra",
    selectedIds: ["d"],
  },
};

// A regular axis end on a phone: the end has no remove button of its own.
export const PhoneSheetSingleWithClear: Story = {
  args: {
    variant: "sheet",
    mode: "single",
    heading: "Wybierz dla",
    targetName: "Kto decyduje? · Prawa strona",
    selectedIds: ["d"],
    onClear: fn(),
  },
};

export const Empty: Story = { args: { groups: [] } };
