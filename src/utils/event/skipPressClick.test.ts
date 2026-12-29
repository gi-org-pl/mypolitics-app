import { fireEvent } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { skipPressClick } from "./skipPressClick";

describe("skipPressClick", () => {
  const onClick = vi.fn();

  beforeEach(() => {
    vi.useFakeTimers();
    document.body.addEventListener("click", onClick);
  });

  afterEach(() => {
    document.body.removeEventListener("click", onClick);
    onClick.mockClear();
    vi.useRealTimers();
  });

  it("keeps the click that ends the press from the page", () => {
    skipPressClick();
    fireEvent.click(document.body);

    expect(onClick).not.toHaveBeenCalled();
  });

  it("lets the next press through", () => {
    skipPressClick();
    vi.runAllTimers();
    fireEvent.click(document.body);

    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
