import { fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { mockResizeObserver } from "@/utils/vitest/mockResizeObserver";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { StartCopyPartRow } from "./StartCopyPartRow";
import type { StartCopyPartRowProps } from "./StartCopyPartRow.types";

const renderRow = (props: Partial<StartCopyPartRowProps> = {}) => {
  const onToggle = vi.fn();

  renderWithI18n(
    <StartCopyPartRow
      name="Pytania"
      count={6}
      isChecked
      onToggle={onToggle}
      {...props}
    />,
  );

  return onToggle;
};

describe("<StartCopyPartRow />", () => {
  // Athena's Checkbox measures a hidden input with a ResizeObserver, which
  // jsdom does not have.
  beforeEach(() => {
    mockResizeObserver();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("given a ticked part with a count", () => {
    it("is a checked checkbox named by the part and its number", () => {
      renderRow();

      expect(screen.getByRole("checkbox", { name: "Pytania6" })).toBeChecked();
    });
  });

  describe("given an unticked part", () => {
    it("is an unchecked checkbox", () => {
      renderRow({ isChecked: false });

      expect(screen.getByRole("checkbox")).not.toBeChecked();
    });
  });

  describe("given no count", () => {
    it("is named by the part alone", () => {
      renderRow({ name: "Opis, baner i logo", count: undefined });

      expect(
        screen.getByRole("checkbox", { name: "Opis, baner i logo" }),
      ).toBeInTheDocument();
    });
  });

  describe("given a count of zero", () => {
    it("shows the zero", () => {
      renderRow({ count: 0 });

      expect(
        screen.getByRole("checkbox", { name: "Pytania0" }),
      ).toBeInTheDocument();
    });
  });

  describe("given children", () => {
    it("draws them under the row, outside the tick's label", () => {
      renderRow({ children: <button type="button">Pod spodem</button> });

      expect(
        screen.getByRole("checkbox", { name: "Pytania6" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Pod spodem" }),
      ).toBeInTheDocument();
    });
  });

  describe("when the tick is pressed", () => {
    it("toggles the part", () => {
      const onToggle = renderRow();

      fireEvent.click(screen.getByRole("checkbox"));

      expect(onToggle).toHaveBeenCalledTimes(1);
    });
  });
});
