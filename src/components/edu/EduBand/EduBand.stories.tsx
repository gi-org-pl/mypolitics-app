import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import bookIcon from "@/assets/icons/book.svg";
import clockIcon from "@/assets/icons/clock.svg";

import { EduBand } from "./EduBand";

const meta = {
  title: "Edu/EduBand",
  component: EduBand,
  parameters: {
    layout: "fullscreen",
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: {
    slug: "edu-poradnik",
    title: "Poradnik myPolitics dla nauczyciela WOS i organizacji",
    lead: "Jak przeprowadzić quiz na lekcji lub w organizacji, jak rozmawiać o poglądach i jak omawiać wyniki.",
    facts: [
      { key: "chapters", icon: bookIcon, label: "6 rozdziałów" },
      { key: "length", icon: clockIcon, label: "Lekcja 45 min" },
    ],
  },
} satisfies Meta<typeof EduBand>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
