import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

import { MotionSwap } from "./MotionSwap";

const GROUPS = ["Gospodarka", "Światopogląd", "Polityka zagraniczna"];

const ROW_CLASS_NAME =
  "rounded-lg border border-gi-ash px-4 py-3 text-base font-bold text-gi-primary";

// A list of groups and the group that opens from it, as the card of the
// axes has them: the heading of the group travels to the top, the rest
// fades, and what stands under the box moves with its height.
const GroupsDemo = () => {
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  return (
    <div className="flex w-full flex-col gap-4">
      <MotionSwap viewKey={openGroup ?? "groups"}>
        {openGroup ? (
          <div className="flex flex-col gap-3">
            <div data-motion-id={openGroup} className={ROW_CLASS_NAME}>
              {openGroup}
            </div>
            {["Oś 1", "Oś 2", "Oś 3"].map((axis) => (
              <div key={axis} className={ROW_CLASS_NAME}>
                {axis}
              </div>
            ))}
            <button
              type="button"
              className="cursor-pointer text-gi-primary underline"
              onClick={() => setOpenGroup(null)}
            >
              Wróć do grup
            </button>
          </div>
        ) : (
          <ul className="flex flex-col gap-3">
            {GROUPS.map((group) => (
              <li key={group}>
                <button
                  type="button"
                  data-motion-id={group}
                  className={`${ROW_CLASS_NAME} w-full cursor-pointer text-left`}
                  onClick={() => setOpenGroup(group)}
                >
                  {group}
                </button>
              </li>
            ))}
          </ul>
        )}
      </MotionSwap>
      <p className="text-sm text-gi-primary">Treść pod spodem</p>
    </div>
  );
};

// A part shown and hidden under a control: an empty view in its place.
const ToggleDemo = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex w-full flex-col gap-4">
      <MotionSwap viewKey={isOpen ? "open" : "closed"}>
        {isOpen && (
          <p className="text-base text-gi-primary">
            Osie, które składają się na pozycję na mapie.
          </p>
        )}
      </MotionSwap>
      <button
        type="button"
        className="cursor-pointer self-start text-gi-primary underline"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? "Ukryj osie" : "Pokaż osie"}
      </button>
    </div>
  );
};

const meta = {
  title: "Shared/MotionSwap",
  component: MotionSwap,
  args: { viewKey: "groups" },
} satisfies Meta<typeof MotionSwap>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Groups: Story = {
  render: () => <GroupsDemo />,
};

export const ShowAndHide: Story = {
  render: () => <ToggleDemo />,
};
