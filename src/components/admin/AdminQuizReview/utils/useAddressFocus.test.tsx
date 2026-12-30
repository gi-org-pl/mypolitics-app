import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it } from "vitest";

import type { AdminQuizPart } from "@/types/admin-quiz-view";

import { useAddressFocus } from "./useAddressFocus";

const Quiz = ({ initial }: { initial: AdminQuizPart }) => {
  const [part, setPart] = useState(initial);
  const { addressesRef, showAddresses } = useAddressFocus(part, setPart);

  return (
    <>
      <button type="button" onClick={showAddresses}>
        Address
      </button>
      <button type="button" onClick={() => setPart("results")}>
        Results
      </button>
      <button type="button" onClick={() => setPart("settings")}>
        Settings
      </button>
      {part === "settings" && (
        <div ref={addressesRef}>
          <input />
        </div>
      )}
    </>
  );
};

const press = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }));

describe("useAddressFocus", () => {
  describe("when the address is asked for", () => {
    it.each<AdminQuizPart>(["settings", "results"])(
      "puts the focus in its field from the %s",
      (initial) => {
        render(<Quiz initial={initial} />);

        press("Address");

        expect(screen.getByRole("textbox")).toHaveFocus();
      },
    );
  });

  describe("when the settings are opened again later", () => {
    it("leaves the focus alone", () => {
      render(<Quiz initial="settings" />);

      press("Address");
      press("Results");
      press("Settings");

      expect(screen.getByRole("textbox")).not.toHaveFocus();
    });
  });
});
