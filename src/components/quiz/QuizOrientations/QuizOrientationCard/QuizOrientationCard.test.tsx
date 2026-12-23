import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizOrientationCard } from "./QuizOrientationCard";

const orientation = createOrientation("a", "Umiarkowany\nkonserwatyzm", {
  color: "#4C75B2",
});

describe("QuizOrientationCard", () => {
  it("is a button named by the orientation that opens its dialog", () => {
    const onOpen = vi.fn();
    renderWithI18n(
      <QuizOrientationCard orientation={orientation} onOpen={onOpen} />,
    );

    const card = screen.getByRole("button", {
      name: "Umiarkowany konserwatyzm",
    });
    fireEvent.click(card);

    expect(card).toHaveAttribute("aria-haspopup", "dialog");
    expect(onOpen).toHaveBeenCalledOnce();
  });

  it("is plain text when there is nothing to open", () => {
    renderWithI18n(<QuizOrientationCard orientation={orientation} />);

    expect(screen.getByText("Umiarkowany konserwatyzm")).toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});
