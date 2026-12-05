import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { GlossaryContext } from "@/utils/glossary/glossaryContext";

import { GlossaryTerm } from "./GlossaryTerm";

describe("<GlossaryTerm />", () => {
  describe("when the word is pressed", () => {
    it("opens the glossary on its entry, named by the word alone", () => {
      const open = vi.fn();

      render(
        <GlossaryContext value={open}>
          <GlossaryTerm entryId="poles">Bieguny</GlossaryTerm>
        </GlossaryContext>,
      );
      fireEvent.click(screen.getByRole("button", { name: "Bieguny" }));

      expect(open).toHaveBeenCalledWith("poles");
    });
  });
});
