import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { userEvent, within } from "storybook/test";

import { RichTextField } from "./RichTextField";

const Field = ({ initial }: { initial: string }) => {
  const [value, setValue] = useState(initial);

  return (
    <div className="max-w-180">
      <RichTextField label="Opis" value={value} onChange={setValue} />
    </div>
  );
};

// The description of a quiz, as Podstawy shows it. Fixture text in the source
// language.
const meta = {
  title: "Editor/RichTextField",
  component: Field,
  args: { initial: "" },
} satisfies Meta<typeof Field>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Empty: Story = {};

export const Formatted: Story = {
  args: {
    initial:
      "**Sześć pytań o transport, budżet i władzę**\n\nSprawdź, które komitety najlepiej pasują do Twoich poglądów przed wyborami.\n\n- 3 kategorie\n- wynik na kompasie i w rankingu komitetów",
  },
};

export const LinkDialog: Story = {
  args: { initial: "Zobacz [opis metody](https://mypolitics.pl/metoda)." },
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", { name: "Link" }),
    );
  },
};
