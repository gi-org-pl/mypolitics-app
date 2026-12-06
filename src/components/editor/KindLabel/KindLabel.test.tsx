import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ORIENTATION_KINDS } from "@/constants/quiz-draft";

import { KindLabel } from "./KindLabel";

describe("<KindLabel />", () => {
  describe("given a kind of the table", () => {
    it("shows the label after a decorative icon", () => {
      const { container } = render(
        <KindLabel kind="idea" label="Idee" kinds={ORIENTATION_KINDS} />,
      );

      expect(screen.getByText("Idee")).toBeTruthy();
      expect(container.querySelector("[aria-hidden]")).not.toBeNull();
    });
  });

  describe("given a kind the table does not know", () => {
    it("still shows the label with an icon", () => {
      const { container } = render(
        <KindLabel kind="newer" label="Nowe" kinds={ORIENTATION_KINDS} />,
      );

      expect(screen.getByText("Nowe")).toBeTruthy();
      expect(container.querySelector("[aria-hidden]")).not.toBeNull();
    });
  });
});
