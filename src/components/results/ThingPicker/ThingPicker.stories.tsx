import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { fn } from "storybook/test";

import {
  MANY_TRAITS,
  SCENE_TRAITS,
} from "@/utils/module-scene/sceneModules.fixtures";

import { ThingPicker } from "./ThingPicker";
import type { PickerThing } from "./ThingPicker.types";

const toThings = ({ traits, earnedIds }: typeof SCENE_TRAITS): PickerThing[] =>
  traits.map(({ id, name = "", imageUrl, color }) => ({
    id,
    name,
    imageUrl,
    color,
    isMissing: !earnedIds?.includes(id),
  }));

const meta = {
  title: "Results/ThingPicker",
  component: ThingPicker,
  args: {
    label: "Cechy",
    things: toThings(SCENE_TRAITS),
    picked: SCENE_TRAITS.traits[1].id,
    onPick: fn(),
  },
  render: function PickerStory(args) {
    const [picked, setPicked] = useState(args.picked);

    return (
      <div className="px-6">
        <ThingPicker {...args} picked={picked} onPick={setPicked} />
      </div>
    );
  },
} satisfies Meta<typeof ThingPicker>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Few: Story = {};

export const Two: Story = {
  args: { things: toThings(SCENE_TRAITS).slice(0, 2) },
};

// Numbered in their colours, with the whole before them and an empty place
// last.
export const Numbered: Story = {
  args: {
    label: "Kategorie pytań",
    things: [
      { id: "all", name: "Cały wynik", hasPicture: false },
      { id: "transport", name: "Transport", number: 1, color: "#ad3f73" },
      { id: "buildings", name: "Zabudowa", number: 2, color: "#0b7285" },
      { id: "past", name: "Zabytki", hasPicture: false, isMissing: true },
    ],
    picked: "transport",
  },
};

// More than the rows show at once: from the tablet up they scroll.
export const Many: Story = {
  args: { things: toThings(MANY_TRAITS) },
};
