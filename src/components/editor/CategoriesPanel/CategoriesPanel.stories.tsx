import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { fn, userEvent, within } from "storybook/test";

import { GlossaryContext } from "@/utils/glossary/glossaryContext";

import { CategoriesPanel } from "./CategoriesPanel";
import { PANEL_CATEGORIES } from "./CategoriesPanel.fixtures";
import type { CategoriesPanelItem } from "./CategoriesPanel.types";

const meta = {
  title: "Editor/CategoriesPanel",
  component: CategoriesPanel,
  args: {
    categories: PANEL_CATEGORIES,
    onRename: fn(),
    onHiddenChange: fn(),
    onImportanceChange: fn(),
    onDelete: fn(),
    onAdd: fn(),
    onClose: fn(),
  },
  // The glossary of the editor's page; a press on "Znaczenie kategorii"
  // shows up in the Actions panel.
  decorators: [
    (Story) => (
      <GlossaryContext value={fn()}>
        <Story />
      </GlossaryContext>
    ),
  ],
  // The story keeps the categories, so every control shows its result.
  render: function Render(args) {
    const [categories, setCategories] = useState<CategoriesPanelItem[]>([
      ...args.categories,
    ]);
    const change = (id: string, patch: Partial<CategoriesPanelItem>) =>
      setCategories((current) =>
        current.map((category) =>
          category.id === id ? { ...category, ...patch } : category,
        ),
      );

    return (
      <CategoriesPanel
        {...args}
        categories={categories}
        onRename={(id, name) => {
          change(id, { name });
          args.onRename(id, name);
        }}
        onHiddenChange={(id, isHidden) => {
          change(id, { isHidden });
          args.onHiddenChange(id, isHidden);
        }}
        onImportanceChange={(id, importance) => {
          change(id, { importance });
          args.onImportanceChange(id, importance);
        }}
        onDelete={(id) => {
          setCategories((current) => current.filter((item) => item.id !== id));
          args.onDelete(id);
        }}
        onAdd={() => {
          setCategories((current) => [
            ...current,
            {
              id: `new-${current.length}`,
              name: "",
              questionCount: 0,
              axisCount: 0,
              isHidden: false,
              importance: 1,
            },
          ]);
          args.onAdd();
        }}
      />
    );
  },
} satisfies Meta<typeof CategoriesPanel>;

export default meta;

type Story = StoryObj<typeof meta>;

// The three categories of the V8 frame; Samorząd is hidden from the taker.
export const Panel: Story = {};

export const HiddenCategory: Story = {
  args: { categories: [{ ...PANEL_CATEGORIES[2] }] },
};

export const Deleting: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", {
        name: "Usuń kategorię: Transport",
      }),
    );
  },
};

export const NewCategory: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", { name: "Dodaj kategorię" }),
    );
  },
};

export const LongNameAndImportedImportance: Story = {
  args: {
    categories: [
      {
        ...PANEL_CATEGORIES[0],
        name: "Gospodarka, podatki i finanse publiczne samorządów",
        questionCount: 128,
        importance: 1.5,
      },
    ],
  },
};

export const NoCategories: Story = { args: { categories: [] } };

// On a phone the panel is a sheet over the whole screen.
export const Phone: Story = {
  globals: { viewport: { value: "mobile1", isRotated: false } },
};
