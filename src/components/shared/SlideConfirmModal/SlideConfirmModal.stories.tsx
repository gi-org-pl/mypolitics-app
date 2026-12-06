import { TextArea } from "@gi-org-pl/athena";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { fireEvent, fn, within } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import eyeOffIcon from "@/assets/icons/eye-off.svg";

import { SlideConfirmModal } from "./SlideConfirmModal";

const meta = {
  title: "Shared/SlideConfirmModal",
  component: SlideConfirmModal,
  args: { isOpen: true, onConfirm: fn(), onCancel: fn() },
  parameters: { viewport: { options: INITIAL_VIEWPORTS } },
} satisfies Meta<typeof SlideConfirmModal>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Axis: Story = {
  args: {
    title: "Usunąć oś „Transport”?",
    description:
      "Jest używana w module „Osie miasta” i w kompasie „Centrum”. Zniknie z obu.",
  },
};

export const Orientation: Story = {
  args: {
    title: "Usunąć orientację „Miasto kierowców”?",
    description:
      "Jest użyta w 2 pytaniach (4 odpowiedzi), na osi „Transport” i w module Kompas. Zniknie ze wszystkich tych miejsc.",
  },
};

export const Question: Story = {
  args: {
    title: "Usunąć pytanie 2?",
    description:
      "„Miasto powinno budować nowe parkingi zamiast ścieżek rowerowych.” Zniknie razem z 4 odpowiedziami i ich dopasowaniem.",
  },
};

export const Category: Story = {
  args: {
    title: "Usunąć kategorię „Finanse”?",
    description: "Jej 2 pytania i 1 oś zostaną bez kategorii.",
  },
};

export const Module: Story = {
  args: {
    title: "Usunąć moduł „Komitety”?",
    description: "Wynik quizu straci ten moduł. Orientacje i osie zostaną.",
  },
};

export const Language: Story = {
  args: {
    title: "Usunąć język „angielski”?",
    description: "Zniknie razem ze wszystkimi tekstami quizu w tym języku.",
  },
};

// The knob held halfway: the trail behind it, the label fading.
export const Sliding: Story = {
  args: Question.args,
  play: async ({ canvasElement }) => {
    const knob = within(canvasElement.ownerDocument.body).getByRole("slider");
    const { left, width } = knob.getBoundingClientRect();
    const track = knob.parentElement?.getBoundingClientRect().width ?? 0;
    const start = left + width / 2;

    fireEvent.pointerDown(knob, { clientX: start, pointerId: 1 });
    fireEvent.pointerMove(knob, {
      clientX: start + (track - width) / 2,
      pointerId: 1,
    });
  },
};

export const Phone: Story = {
  args: Orientation.args,
  globals: { viewport: { value: "iphone12", isRotated: false } },
};

// A step that is not a deletion: its own words on the track, its own icon on
// the knob, and the reason it needs above the track (fictional quiz).
export const Unpublish: Story = {
  args: {
    title: "Wycofać quiz z publikacji?",
    description:
      "Quiz przestanie przyjmować odpowiedzi i wróci do autora jako szkic.",
    slideLabel: "Przesuń, aby wycofać",
    icon: eyeOffIcon,
    children: (
      <TextArea
        label="Uwagi dla autora"
        value="Pytanie 4 sugeruje jedną odpowiedź. Popraw je i wyślij quiz ponownie."
        onChange={() => undefined}
        characterLimit={500}
        className="h-28 w-full"
      />
    ),
  },
};

// Nothing to send yet: the reason is empty, so the knob stays put.
export const Disabled: Story = {
  args: {
    title: "Zawiesić konto?",
    description:
      "Wylogujemy tę osobę ze wszystkich urządzeń. Powód wyślemy jej e-mailem.",
    slideLabel: "Przesuń, aby zawiesić",
    isDisabled: true,
    children: (
      <TextArea
        label="Powód"
        value=""
        onChange={() => undefined}
        characterLimit={500}
        className="h-28 w-full"
      />
    ),
  },
};
