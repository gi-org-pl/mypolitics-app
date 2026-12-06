import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { GlossaryContext } from "@/utils/glossary/glossaryContext";

import { AddModuleMenu } from "./AddModuleMenu";

const meta = {
  title: "Editor/AddModuleMenu",
  component: AddModuleMenu,
  args: {
    hasHeader: false,
    onAdd: fn(),
    onClose: fn(),
  },
  // The glossary of the editor's page; a press on "moduł" shows up in the
  // Actions panel.
  decorators: [
    (Story) => (
      <GlossaryContext value={fn()}>
        <Story />
      </GlossaryContext>
    ),
  ],
} satisfies Meta<typeof AddModuleMenu>;

export default meta;

type Story = StoryObj<typeof meta>;

// A quiz without a header: all eight types can be added. Below the computer
// width the menu shows only as the sheet (next story).
export const AllTypes: Story = {};

// The quiz has its header: the header stays in the list, dimmed, "Dodany".
export const HeaderAlreadyPresent: Story = { args: { hasHeader: true } };

// A phone, after "Dodaj moduł" under the modules: a sheet from the bottom
// over the dimmed editor, with the cross.
export const PhoneSheet: Story = {
  args: { hasHeader: true, isSheetOpen: true },
};
