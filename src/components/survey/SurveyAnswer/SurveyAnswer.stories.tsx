import type { Meta, StoryObj } from "@storybook/react";
import { SurveyAnswer } from "./SurveyAnswer";

const meta: Meta<typeof SurveyAnswer> = {
  title: "Survey/SurveyAnswer",
  component: SurveyAnswer,
  args: {
    onClick: () => {},
  },
};

export default meta;
type Story = StoryObj<typeof SurveyAnswer>;

export const StronglyAgree: Story = {
  args: {
    type: "strongly-agree",
    title: "Zdecydowanie się zgadzam",
  },
};

export const Agree: Story = {
  args: {
    type: "agree",
    title: "Zgadzam się",
  },
};

// The answer given before, on a question the taker stepped back to.
export const AgreeGivenBefore: Story = {
  args: {
    type: "agree",
    title: "Zgadzam się",
    isSelected: true,
  },
};

export const Disagree: Story = {
  args: {
    type: "disagree",
    title: "Nie zgadzam się",
  },
};

export const StronglyDisagree: Story = {
  args: {
    type: "strongly-disagree",
    title: "Zdecydowanie się nie zgadzam",
  },
};

export const Custom: Story = {
  args: {
    type: "custom",
    title: "Odpowiedź niestandardowa",
  },
};

export const CustomSelectableUnselected: Story = {
  args: {
    type: "custom-selectable",
    isSelected: false,
    title: "Odpowiedź możliwa do wybrania",
  },
};

export const CustomSelectableSelected: Story = {
  args: {
    type: "custom-selectable",
    isSelected: true,
    title: "Odpowiedź możliwa do wybrania",
  },
};

export const DisabledStronglyAgree: Story = {
  args: {
    type: "strongly-agree",
    isDisabled: true,
    title: "Zdecydowanie się zgadzam",
  },
};

export const DisabledCustomSelectable: Story = {
  args: {
    type: "custom-selectable",
    isDisabled: true,
    isSelected: false,
    title: "Odpowiedź możliwa do wybrania",
  },
};

export const LongTitle: Story = {
  args: {
    type: "custom-selectable",
    isSelected: true,
    title:
      "Bardzo długa odpowiedź, która nie mieści się w jednej linii wąskiego ekranu i dlatego zawija się do kolejnych",
  },
};

// Ctrl or Meta held: the answer shows the digit that chooses it.
export const WithShortcutShown: Story = {
  args: {
    type: "agree",
    title: "Częściowo za",
    shortcut: 2,
    isShortcutShown: true,
  },
};

// A radio of a radio group, as the home page asks the first question: the
// group moves the focus between its answers with the arrows.
export const Radio: Story = {
  args: {
    type: "agree",
    title: "Częściowo za",
    radio: { isChecked: false, isFocusable: true },
  },
};
