import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { ConfirmDeleteModal } from "./ConfirmDeleteModal";

const meta = {
  title: "Editor/ConfirmDeleteModal",
  component: ConfirmDeleteModal,
  args: { isOpen: true, onConfirm: fn(), onCancel: fn() },
  parameters: { viewport: { options: INITIAL_VIEWPORTS } },
} satisfies Meta<typeof ConfirmDeleteModal>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Axis: Story = {
  args: {
    title: "Usunąć oś „Transport”?",
    consequences: ["moduł „Osie miasta”", "kompas „Centrum”"],
  },
};

export const Orientation: Story = {
  args: {
    title: "Usunąć orientację „Rowerzysta”?",
    consequences: ["2 odpowiedzi", "oś „Transport”", "moduł „Typ mieszkańca”"],
  },
};

export const Question: Story = { args: { title: "Usunąć pytanie 3?" } };

export const Category: Story = {
  args: {
    title: "Usunąć kategorię „Finanse”?",
    consequences: ["2 pytania zostaną bez kategorii"],
  },
};

export const Module: Story = { args: { title: "Usunąć moduł „Ranking”?" } };

// On a phone the actions stack, the main one on top.
export const Phone: Story = {
  args: Orientation.args,
  globals: { viewport: { value: "iphone12", isRotated: false } },
};
