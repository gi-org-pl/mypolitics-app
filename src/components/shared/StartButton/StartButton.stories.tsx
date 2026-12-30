import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { userEvent } from "storybook/test";
import { MOTION_PAUSE_STORAGE_KEY } from "@/constants/motion";
import { START_BUTTON_GROUP_CLASS_NAME } from "@/constants/start-button";
import { setMotionPaused } from "@/utils/motion/setMotionPaused";

import { StartButton } from "./StartButton";

// Point at a button with the mouse, Tab to it, press it. The pill needs a
// router; the round disc moves with the group around it, which on a page is
// its quiz card - here an invisible box. Neither decorator adds anything
// visible. The white buttons stand on Storybook's dark background (a
// global, not a wrapper).
//
// The props are a union of the two shapes, so the stories are typed by the
// component rather than by `meta`, whose args would leave no shape free.
const meta: Meta<typeof StartButton> = {
  title: "Shared/StartButton",
  component: StartButton,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <span className={`${START_BUTTON_GROUP_CLASS_NAME} inline-flex`}>
          <Story />
        </span>
      </MemoryRouter>
    ),
  ],
  args: {
    shape: "pill",
    tone: "primary",
    label: "Rozpocznij quiz",
    to: "/surveys/qt-2025",
  },
};

export default meta;

type Story = StoryObj<typeof StartButton>;

const tabToButton = async () => {
  await userEvent.tab();
};

// The motion stops as after the stop-motion button, and starts again when
// the story is left.
const stopMotion = () => {
  setMotionPaused(true);

  return () => window.localStorage.removeItem(MOTION_PAUSE_STORAGE_KEY);
};

export const Pill: Story = {};

export const PillFocused: Story = { play: tabToButton };

// The start of the home page hero and of the closing band of a quiz page.
export const PillWhite: Story = {
  args: { tone: "white" },
  globals: { backgrounds: { value: "dark" } },
};

export const PillWhiteFocused: Story = {
  args: { tone: "white" },
  globals: { backgrounds: { value: "dark" } },
  play: tabToButton,
};

// The play disc of a quiz tile.
export const Round: Story = {
  args: { shape: "round", tone: "white" },
  globals: { backgrounds: { value: "dark" } },
};

// The play disc of a featured quiz card.
export const RoundTeal: Story = {
  args: { shape: "round", tone: "primary" },
};

// The play disc of a quiz row on a phone.
export const RoundSmall: Story = {
  args: { shape: "round", tone: "primary", size: "sm" },
};

// A quiz the taker has begun: the continue icon in place of the triangle,
// with the same bars; the label says to continue.
export const PillContinue: Story = {
  args: { label: "Kontynuuj quiz", isContinue: true },
};

export const PillContinueFocused: Story = {
  args: { label: "Kontynuuj quiz", isContinue: true },
  play: tabToButton,
};

export const PillWhiteContinue: Story = {
  args: { tone: "white", label: "Kontynuuj quiz", isContinue: true },
  globals: { backgrounds: { value: "dark" } },
};

export const RoundContinue: Story = {
  args: { shape: "round", tone: "white", isContinue: true },
  globals: { backgrounds: { value: "dark" } },
};

export const RoundTealContinue: Story = {
  args: { shape: "round", tone: "primary", isContinue: true },
};

export const RoundSmallContinue: Story = {
  args: { shape: "round", tone: "primary", size: "sm", isContinue: true },
};

// Under reduced motion or after the stop-motion button: the plain triangle,
// only the colour changes.
export const Still: Story = { beforeEach: stopMotion };

export const StillContinue: Story = {
  args: { label: "Kontynuuj quiz", isContinue: true },
  beforeEach: stopMotion,
};
