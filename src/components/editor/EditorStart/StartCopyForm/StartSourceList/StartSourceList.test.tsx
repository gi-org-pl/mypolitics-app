import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import type { StartSource } from "../../EditorStart.types";
import { StartSourceList } from "./StartSourceList";
import type { StartSourceListProps } from "./StartSourceList.types";

const SOURCES: StartSource[] = [
  { key: "sample", kind: "sample", ref: "s", title: "Przykładowy quiz" },
  { key: "draft:a", kind: "draft", ref: "a", title: "Wybory miejskie" },
  { key: "quiz:b", kind: "quiz", ref: "b", title: "Test poglądów" },
];

const renderList = (props: Partial<StartSourceListProps> = {}) => {
  const handlers = { onQueryChange: vi.fn(), onChange: vi.fn() };

  renderWithI18n(
    <StartSourceList sources={SOURCES} query="" {...handlers} {...props} />,
  );

  return handlers;
};

describe("<StartSourceList />", () => {
  describe("given sources and no search", () => {
    it("is the group 'Z którego quizu?' with a search box and a radio per source", () => {
      renderList();

      expect(
        screen.getByRole("group", { name: "Z którego quizu?" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("searchbox", { name: "Szukaj quizu" }),
      ).toBeInTheDocument();
      expect(screen.getAllByRole("radio")).toHaveLength(3);
      expect(
        screen.queryByText("Żaden quiz nie ma takiego tytułu."),
      ).not.toBeInTheDocument();
    });

    it("checks none while no source is chosen", () => {
      renderList();

      for (const radio of screen.getAllByRole("radio")) {
        expect(radio).not.toBeChecked();
      }
    });
  });

  describe("given a chosen source", () => {
    it("checks only its radio", () => {
      renderList({ sourceKey: "draft:a" });

      expect(
        screen.getByRole("radio", { name: /Wybory miejskie/ }),
      ).toBeChecked();
      expect(
        screen.getByRole("radio", { name: /Test poglądów/ }),
      ).not.toBeChecked();
    });
  });

  describe("given a search", () => {
    it("lists only the sources whose title holds it", () => {
      renderList({ query: "WYBORY" });

      expect(screen.getAllByRole("radio")).toHaveLength(1);
      expect(
        screen.getByRole("radio", { name: /Wybory miejskie/ }),
      ).toBeInTheDocument();
    });

    it("says no quiz has such a title when none does", () => {
      renderList({ query: "xyz" });

      expect(screen.queryByRole("radio")).not.toBeInTheDocument();
      expect(
        screen.getByText("Żaden quiz nie ma takiego tytułu."),
      ).toBeInTheDocument();
    });
  });

  describe("when the author types in the search box", () => {
    it("reports the text", () => {
      const { onQueryChange } = renderList();

      fireEvent.change(screen.getByRole("searchbox"), {
        target: { value: "test" },
      });

      expect(onQueryChange).toHaveBeenCalledWith("test");
    });
  });

  describe("when a source is chosen", () => {
    it("reports its key", () => {
      const { onChange } = renderList();

      fireEvent.click(screen.getByRole("radio", { name: /Test poglądów/ }));

      expect(onChange).toHaveBeenCalledWith("quiz:b");
    });
  });
});
