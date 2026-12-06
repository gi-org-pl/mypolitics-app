import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { EditorNotice } from "./EditorNotice";

describe("<EditorNotice />", () => {
  describe("given what is missing", () => {
    it("says it on the red band with the warning mark", () => {
      render(<EditorNotice>Brakuje: wybierz osie</EditorNotice>);

      const notice = screen.getByText("Brakuje: wybierz osie")
        .parentElement as HTMLElement;

      expect(notice.className).toContain("bg-gi-red/8");
      expect(notice.querySelector("[aria-hidden]")).toBeTruthy();
    });
  });
});
