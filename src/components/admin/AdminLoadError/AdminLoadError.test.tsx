import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminLoadError } from "./AdminLoadError";

describe("<AdminLoadError />", () => {
  it("is announced and says nothing could be read", () => {
    renderWithI18n(<AdminLoadError onRetry={vi.fn()} />);

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Nie udało się wczytać",
    );
  });

  describe("when the retry is pressed", () => {
    it("asks to read again", () => {
      const onRetry = vi.fn();
      renderWithI18n(<AdminLoadError onRetry={onRetry} />);

      fireEvent.click(screen.getByRole("button", { name: "Spróbuj ponownie" }));

      expect(onRetry).toHaveBeenCalledTimes(1);
    });
  });
});
