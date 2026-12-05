import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn, userEvent, within } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import type { OrientationGroup } from "@/types/orientation";

import { OrientationPool } from "./OrientationPool";

// The pool as the side panel of Podstawy and Pytania draws it, 368 px wide
// on a computer.
const GROUPS: OrientationGroup[] = [
  {
    id: "organisation",
    label: "Organizacje",
    orientations: [
      { id: "a", name: "Komitet Zielone Miasto", color: "#3E9B5B" },
      { id: "b", name: "Komitet Rozsądny Budżet", color: "#B5523B" },
      { id: "c", name: "Lista Mieszkańców", color: "#3B6FB5" },
    ],
  },
  {
    id: "idea",
    label: "Idee",
    orientations: [
      { id: "d", name: "Zieleń w mieście", color: "#3E9B5B" },
      { id: "e", name: "Wolny rynek", color: "#3B6FB5" },
    ],
  },
  {
    id: "pole",
    label: "Bieguny",
    orientations: [
      { id: "f", name: "Miasto pieszych", color: "#3E9B5B" },
      { id: "g", name: "Miasto kierowców", color: "#5C6BC0" },
    ],
  },
];

const meta = {
  title: "Editor/OrientationPool",
  component: OrientationPool,
  args: { groups: GROUPS, onCreate: fn() },
  parameters: { viewport: { options: INITIAL_VIEWPORTS } },
  decorators: [
    (Story) => (
      <div className="max-w-92">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof OrientationPool>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Full: Story = {};

export const Searching: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.type(within(canvasElement).getByRole("searchbox"), "miast");
  },
};

export const CollapsedGroup: Story = {
  args: { defaultCollapsedIds: ["pole"] },
};

export const Dragging: Story = { args: { draggedId: "b" } };

export const Phone: Story = {
  args: { isDraggable: false, defaultCollapsedIds: ["idea", "pole"] },
  globals: { viewport: { value: "iphone12", isRotated: false } },
};

export const Empty: Story = { args: { groups: [] } };
