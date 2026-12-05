import { fireEvent, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EditorLocalNotice } from "./EditorLocalNotice";

describe("<EditorLocalNotice />", () => {
  afterEach(() => {
    sessionStorage.clear();
  });

  describe("given it was not closed", () => {
    it("says where the draft is kept and offers the export", () => {
      const onExport = vi.fn();
      renderWithI18n(<EditorLocalNotice onExport={onExport} />);

      expect(
        screen.getByText(/Szkic jest zapisany tylko w tej przeglądarce/),
      ).toBeVisible();
      fireEvent.click(screen.getByRole("button", { name: "wyeksportuj go" }));

      expect(onExport).toHaveBeenCalledTimes(1);
    });
  });

  describe("when it is closed", () => {
    it("disappears", () => {
      const { container } = renderWithI18n(
        <EditorLocalNotice onExport={vi.fn()} />,
      );

      fireEvent.click(screen.getByRole("button", { name: "Zamknij" }));

      expect(container).toBeEmptyDOMElement();
    });
  });
});
