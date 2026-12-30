import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { AdminQuizSlugs } from "./AdminQuizSlugs";

const meta: Meta<typeof AdminQuizSlugs> = {
  title: "Admin/AdminQuizSlugs",
  component: AdminQuizSlugs,
  args: {
    title: "Jak oszczędzać wodę w mieście?",
    slugs: ["oszczedzanie-wody", "woda-w-miescie", "deszczowka"],
    isSaving: false,
    onChange: fn(async () => true),
  },
};

export default meta;

type Story = StoryObj<typeof AdminQuizSlugs>;

// Three addresses: the main one first, the old ones still open the quiz.
export const WithSlugs: Story = {};

// No address yet: the title is offered as a slug to add; the field is empty.
export const Proposal: Story = { args: { slugs: [] } };

// A save running: the actions wait.
export const Saving: Story = { args: { isSaving: true } };

// The API refused the save: another quiz has the address.
export const Taken: Story = {
  args: {
    slugs: ["oszczedzanie-wody"],
    failure: { kind: "taken", slugs: ["woda"] },
  },
};

// A title as long as the API's limit allows, proposed in whole words.
export const LongTitle: Story = {
  args: {
    slugs: [],
    title:
      "Jak miasto może oszczędzać wodę: deszczówka, zieleń, opłaty za zużycie, retencja na dachach i parkingach, nowe osiedla",
  },
};
