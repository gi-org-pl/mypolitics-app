import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn, userEvent, within } from "storybook/test";

import { LanguagesSection } from "./LanguagesSection";

const meta = {
  title: "Editor/LanguagesSection",
  component: LanguagesSection,
  args: {
    languages: { default: "pl", supported: ["pl"] },
    onAdd: fn(),
    onRemove: fn(),
  },
} satisfies Meta<typeof LanguagesSection>;

export default meta;

type Story = StoryObj<typeof meta>;

export const OneLanguage: Story = {};

export const TwoLanguages: Story = {
  args: { languages: { default: "pl", supported: ["pl", "en"] } },
};

export const AddOpen: Story = {
  args: { languages: { default: "pl", supported: ["pl", "en"] } },
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", { name: "Dodaj język" }),
    );
  },
};

export const RemoveConfirmation: Story = {
  args: { languages: { default: "pl", supported: ["pl", "en"] } },
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", { name: "Usuń: angielski" }),
    );
  },
};

// Every language of the table: nothing is left to add. A language the table
// does not know (from an import) shows its code in place of a flag.
export const AllLanguagesAndUnknown: Story = {
  args: {
    languages: { default: "pl", supported: ["pl", "en", "uk", "de", "fr"] },
  },
};
