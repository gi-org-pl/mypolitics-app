import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { GlossaryEntry } from "./GlossaryEntry";

const renderEntry = (isOpened?: boolean) =>
  render(
    <dl>
      <GlossaryEntry
        term="Oś"
        text="Para przeciwnych stron."
        isOpened={isOpened}
      />
    </dl>,
  );

describe("<GlossaryEntry />", () => {
  describe("given the entry the glossary opened on", () => {
    it("stands out on a tint and is scrolled to", () => {
      const scroll = vi.fn();
      Element.prototype.scrollIntoView = scroll;

      renderEntry(true);

      expect(screen.getByRole("term").parentElement?.className).toContain(
        "bg-gi-ash",
      );
      expect(scroll).toHaveBeenCalledTimes(1);
    });
  });

  describe("given any other entry", () => {
    it("is plain and stays where it is", () => {
      const scroll = vi.fn();
      Element.prototype.scrollIntoView = scroll;

      renderEntry();

      expect(screen.getByRole("term").parentElement?.className).not.toContain(
        "bg-gi-ash",
      );
      expect(screen.getByRole("definition").textContent).toBe(
        "Para przeciwnych stron.",
      );
      expect(scroll).not.toHaveBeenCalled();
    });
  });
});
