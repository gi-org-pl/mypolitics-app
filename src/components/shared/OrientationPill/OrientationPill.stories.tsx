import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { OrientationPill } from "./OrientationPill";

// A white bicycle on the orientation's disc, like the sample quiz's
// "Rowerzysta".
const bicycleUrl = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" fill="none" stroke="white" stroke-width="1.6"><circle cx="9" cy="17" r="3.5"/><circle cx="19" cy="17" r="3.5"/><path d="M9 17l3-6h4l3 6M12 11l-1-2h-2"/></svg>',
)}`;

const meta = {
  title: "Shared/OrientationPill",
  component: OrientationPill,
  args: {
    orientation: { name: "Rowerzysta", imageUrl: bicycleUrl, color: "#2E9E8F" },
  },
} satisfies Meta<typeof OrientationPill>;

export default meta;

type Story = StoryObj<typeof meta>;

export const InThePool: Story = { args: { variant: "pool" } };

export const InTheSidePanel: Story = { args: { variant: "panel" } };

export const InATarget: Story = {
  args: { variant: "target", onRemove: fn() },
};

export const Dragged: Story = { args: { variant: "dragged" } };

export const Trace: Story = { args: { variant: "trace" } };

export const ReadOnly: Story = { args: { variant: "readOnly" } };

export const LongName: Story = {
  args: {
    variant: "target",
    onRemove: fn(),
    orientation: {
      name: "Komitet Wyborczy Wyborców Rozsądny Budżet i Zielone Miasto dla Wszystkich",
      imageUrl: bicycleUrl,
      color: "#B5523B",
    },
  },
};
