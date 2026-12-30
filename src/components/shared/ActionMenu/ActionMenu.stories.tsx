import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { fn, userEvent, within } from "storybook/test";

import checkIcon from "@/assets/icons/check.svg";
import clockIcon from "@/assets/icons/clock.svg";
import copyIcon from "@/assets/icons/copy.svg";
import playIcon from "@/assets/icons/play.svg";
import trashIcon from "@/assets/icons/trash.svg";

import { ActionMenu } from "./ActionMenu";

const meta: Meta<typeof ActionMenu> = {
  title: "Shared/ActionMenu",
  component: ActionMenu,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <div className="flex h-80 items-start justify-end bg-gi-ash p-4">
          <Story />
        </div>
      </MemoryRouter>
    ),
  ],
  args: {
    title: "Szkoła marzeń",
    layout: "popover",
    items: [
      { key: "try", icon: playIcon, label: "Wypróbuj", to: "/try" },
      { key: "copy", icon: copyIcon, label: "Duplikuj", onSelect: fn() },
      {
        key: "delete",
        icon: trashIcon,
        label: "Usuń",
        isDanger: true,
        onSelect: fn(),
      },
    ],
  },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button"));
  },
};

export default meta;

type Story = StoryObj<typeof ActionMenu>;

export const Popover: Story = {};

export const Sheet: Story = { args: { layout: "sheet" } };

// A button with its own words, over links with a second line, the current
// one filled.
export const Labelled: Story = {
  decorators: [
    (Story) => (
      <div className="w-full">
        <Story />
      </div>
    ),
  ],
  args: {
    title: "Wersje quizu",
    label: "Wersja 2 z 2",
    items: [
      {
        key: "2",
        icon: clockIcon,
        label: "Wersja 2",
        detail: "27.12.2026 · Czeka na sprawdzenie",
        to: "/2",
        isCurrent: true,
      },
      {
        key: "1",
        icon: checkIcon,
        iconClassName: "text-mp-green",
        label: "Wersja 1",
        detail: "3.11.2026 · Aktualna",
        to: "/1",
      },
    ],
  },
};
