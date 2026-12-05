import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { fn, userEvent, within } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig } from "@/types/avatar";

import { AvatarParts } from "./AvatarParts";
import type { AvatarPartsProps } from "./AvatarParts.types";

// The cyclist orientation of the V8 frames: a figure of M with the preset's
// parts, on the sea green disc.
const ROWERZYSTA: AvatarConfig = {
  style: "01",
  symbol: "bicycle",
  preset: "m",
  parts: { ...AVATAR_PRESETS.m.parts },
  colors: { ...AVATAR_PRESETS.m.colors },
};

// The part editor keeps the avatar it hands on, as the orientation form does.
const Editable = (props: AvatarPartsProps) => {
  const [config, setConfig] = useState(props.config);

  return (
    <div className="w-full max-w-146">
      <AvatarParts
        {...props}
        config={config}
        onChange={(next) => {
          setConfig(next);
          props.onChange(next);
        }}
      />
    </div>
  );
};

const meta = {
  title: "Editor/AvatarParts",
  component: AvatarParts,
  args: { config: ROWERZYSTA, color: "#2a9d8f", onChange: fn() },
  parameters: { viewport: { options: INITIAL_VIEWPORTS } },
  render: (args) => <Editable {...args} />,
} satisfies Meta<typeof AvatarParts>;

export default meta;

type Story = StoryObj<typeof meta>;

const openTab =
  (name: string): Story["play"] =>
  async ({ canvasElement }) => {
    const tab = within(canvasElement).getByRole("tab", { name });

    await userEvent.click(tab);
    // A click leaves no keyboard focus ring in the picture.
    tab.blur();
  };

export const Face: Story = {};

export const Skin: Story = { play: openTab("Skóra") };

export const Hair: Story = { play: openTab("Włosy") };

export const FacialHair: Story = { play: openTab("Zarost") };

export const Glasses: Story = {
  args: {
    config: { ...ROWERZYSTA, parts: { ...ROWERZYSTA.parts, glasses: "round" } },
  },
  play: openTab("Okulary"),
};

export const Earrings: Story = {
  args: {
    config: { ...ROWERZYSTA, parts: { ...ROWERZYSTA.parts, earrings: "drop" } },
  },
  play: openTab("Kolczyki"),
};

// A suit: its colour and the colour of the shirt under it.
export const Top: Story = {
  args: {
    config: { ...ROWERZYSTA, parts: { ...ROWERZYSTA.parts, top: "suit" } },
  },
  play: openTab("Ubranie"),
};

// A tie: its colour is offered.
export const Neck: Story = {
  args: {
    config: { ...ROWERZYSTA, parts: { ...ROWERZYSTA.parts, neck: "tie" } },
  },
  play: openTab("Szyja"),
};

// K: hair at the front and at the back, no facial hair.
export const Female: Story = {
  args: {
    config: {
      ...ROWERZYSTA,
      preset: "f",
      parts: { ...AVATAR_PRESETS.f.parts },
      colors: { ...AVATAR_PRESETS.f.colors },
    },
  },
  play: openTab("Włosy"),
};

export const Silhouette: Story = {
  args: { config: { ...ROWERZYSTA, style: "04" }, color: "#3f7fbf" },
};

export const Phone: Story = {
  globals: { viewport: { value: "iphone12", isRotated: false } },
  play: openTab("Ubranie"),
};
