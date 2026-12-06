import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import devicesIcon from "@/assets/icons/devices.svg";
import mailIcon from "@/assets/icons/mail.svg";
import pencilIcon from "@/assets/icons/pencil.svg";
import signOutIcon from "@/assets/icons/sign-out.svg";
import { AccountIconButton } from "@/components/account/AccountIconButton/AccountIconButton";

import { AccountRow } from "./AccountRow";

const meta = {
  title: "Account/AccountRow",
  component: AccountRow,
  args: {
    icon: devicesIcon,
    label: "Urządzenia",
    value: "Wyloguj wszędzie",
    action: (
      <AccountIconButton
        label="Wyloguj ze wszystkich urządzeń"
        icon={signOutIcon}
        iconSize={18}
        onPress={fn()}
      />
    ),
  },
} satisfies Meta<typeof AccountRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

// A value longer than the line wraps instead of being cut.
export const LongValue: Story = {
  args: {
    icon: mailIcon,
    label: "E-mail",
    value:
      "aleksandra.konstantynopolitanczykowna@przyklad-bardzo-dlugi.example.com",
    action: (
      <AccountIconButton label="Zmień" icon={pencilIcon} onPress={fn()} />
    ),
  },
};

// A row that only says something: no control.
export const WithoutAction: Story = {
  args: {
    icon: mailIcon,
    label: "E-mail",
    value: "ala.nowak@example.com",
    action: undefined,
  },
};
