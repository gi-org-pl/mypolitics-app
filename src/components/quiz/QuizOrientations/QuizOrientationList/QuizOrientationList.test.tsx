import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { Orientation } from "@/types/orientation";
import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { createOrientations } from "../QuizOrientations.fixtures";
import { QuizOrientationList } from "./QuizOrientationList";

const getNames = (count: number) =>
  Array.from({ length: count }, (_, index) => `Pogląd ${index + 1}`);

const renderList = (orientations: Orientation[]) => {
  const onOpen = vi.fn();
  renderWithI18n(
    <QuizOrientationList orientations={orientations} onOpen={onOpen} />,
  );

  return onOpen;
};

describe("QuizOrientationList", () => {
  it("opens the orientation that is pressed", () => {
    const orientations = createOrientations("ideology", getNames(3));
    const onOpen = renderList(orientations);

    fireEvent.click(screen.getByRole("button", { name: "Pogląd 2" }));

    expect(onOpen).toHaveBeenCalledExactlyOnceWith(orientations[1]);
  });

  it("has no control for an orientation with nothing to read", () => {
    renderList([
      createOrientation("a", "Kobiety", { description: "Kobiety" }),
      ...createOrientations("ideology", getNames(1)),
    ]);

    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getAllByRole("button")).toHaveLength(1);
  });

  it("shows a list only a little longer than the preview whole", () => {
    renderList(createOrientations("ideology", getNames(16)));

    expect(screen.getAllByRole("listitem")).toHaveLength(16);
    expect(
      screen.queryByRole("button", { name: /Pokaż wszystkie/ }),
    ).not.toBeInTheDocument();
  });

  it("starts a long list with its first rows, then shows the rest and moves the focus to it", () => {
    renderList(createOrientations("ideology", getNames(17)));
    expect(screen.getAllByRole("listitem")).toHaveLength(12);

    fireEvent.click(
      screen.getByRole("button", { name: "Pokaż wszystkie (17)" }),
    );

    expect(screen.getAllByRole("listitem")).toHaveLength(17);
    expect(
      screen.queryByRole("button", { name: /Pokaż wszystkie/ }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Pogląd 13" })).toHaveFocus();
  });

  it("moves the focus to the list when the rest has no control", () => {
    renderList(getNames(17).map((name) => createOrientation(name, name)));

    fireEvent.click(
      screen.getByRole("button", { name: "Pokaż wszystkie (17)" }),
    );

    const list = screen.getByRole("list");
    expect(within(list).queryByRole("button")).not.toBeInTheDocument();
    expect(list).toHaveFocus();
  });
});
