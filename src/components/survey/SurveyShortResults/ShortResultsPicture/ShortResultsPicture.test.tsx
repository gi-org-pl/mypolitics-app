import { screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { mockResizeObserver } from "@/utils/vitest/mockResizeObserver";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ShortResultsPicture } from "./ShortResultsPicture";

// jsdom lays nothing out: the box and the card are given sizes.
const stubSizes = (boxWidth: number, cardHeight: number) => {
  vi.spyOn(Element.prototype, "clientWidth", "get").mockReturnValue(boxWidth);
  vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(600);
  vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(
    cardHeight,
  );
};

const renderPicture = () =>
  renderWithI18n(
    <ShortResultsPicture>
      <p>Karta</p>
    </ShortResultsPicture>,
  );

const getBox = () => screen.getByTestId("short-results-picture");

describe("<ShortResultsPicture />", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("draws the card as wide as its box, and as tall as that makes it", () => {
    stubSizes(300, 700);
    renderPicture();

    expect(getBox().style.height).toBe("350px");
    expect(getBox().firstElementChild).toHaveStyle({
      transform: "scale(0.5)",
    });
  });

  it("follows the size of the box and of the card", () => {
    const { observers, resize } = mockResizeObserver();

    stubSizes(300, 700);
    const { unmount } = renderPicture();

    stubSizes(600, 800);
    resize(0);

    expect(getBox().style.height).toBe("800px");
    expect(observers[0].elements).toHaveLength(2);

    unmount();

    expect(observers[0].isDisconnected).toBe(true);
  });

  it("keeps the size of the card without a layout", () => {
    renderPicture();

    expect(getBox().style.height).toBe("");
    expect(getBox().firstElementChild).toHaveStyle({ transform: "scale(1)" });
  });
});
