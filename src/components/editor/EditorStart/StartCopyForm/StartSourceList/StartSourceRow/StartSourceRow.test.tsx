import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import type { StartSource } from "../../../EditorStart.types";
import { StartSourceRow } from "./StartSourceRow";
import type { StartSourceRowProps } from "./StartSourceRow.types";

const DRAFT: StartSource = {
  key: "draft:d-1",
  kind: "draft",
  ref: "d-1",
  title: "Wybory miejskie",
  counts: { questions: 5, orientations: 2 },
};

const renderRow = (props: Partial<StartSourceRowProps> = {}) => {
  const onSelect = vi.fn();

  renderWithI18n(
    <StartSourceRow
      source={DRAFT}
      groupName="sources"
      isChecked={false}
      onSelect={onSelect}
      {...props}
    />,
  );

  return onSelect;
};

describe("<StartSourceRow />", () => {
  describe("given a draft with counts", () => {
    it("is a radio named by its title and what it holds", () => {
      renderRow();

      const radio = screen.getByRole("radio", {
        name: "Wybory miejskie5 pytań · 2 orientacje",
      });

      expect(radio).toHaveAttribute("name", "sources");
      expect(radio).not.toBeChecked();
      expect(screen.queryByText("Wzór")).not.toBeInTheDocument();
    });
  });

  describe("given the sample", () => {
    it("carries the 'Wzór' badge", () => {
      renderRow({
        source: {
          key: "sample",
          kind: "sample",
          ref: "s",
          title: "Przykładowy quiz",
          counts: { questions: 6, orientations: 20, axes: 3 },
        },
      });

      expect(screen.getByText("Wzór")).toBeInTheDocument();
      expect(
        screen.getByText(
          "wzór od myPolitics · 6 pytań · 20 orientacji · 3 osie",
        ),
      ).toBeInTheDocument();
    });
  });

  describe("given a source with nothing to detail", () => {
    it("shows its title alone", () => {
      renderRow({ source: { ...DRAFT, counts: undefined } });

      expect(screen.getByRole("radio")).toHaveAccessibleName("Wybory miejskie");
    });
  });

  describe("given the chosen source", () => {
    it("has its radio checked", () => {
      renderRow({ isChecked: true });

      expect(screen.getByRole("radio")).toBeChecked();
    });
  });

  describe("when the row is clicked", () => {
    it("selects it", () => {
      const onSelect = renderRow();

      fireEvent.click(screen.getByText("Wybory miejskie"));

      expect(onSelect).toHaveBeenCalledTimes(1);
    });
  });
});
