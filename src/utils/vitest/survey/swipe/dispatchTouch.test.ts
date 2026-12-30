import { afterEach, describe, expect, it, vi } from "vitest";

import { dispatchTouch } from "./dispatchTouch";

describe("dispatchTouch()", () => {
  afterEach(() => document.body.replaceChildren());

  it("tells the element of the fingers and returns the event", () => {
    const onTouch = vi.fn((event: Event) => event.preventDefault());
    const button = document.body.appendChild(document.createElement("button"));

    button.addEventListener("touchmove", onTouch);

    const event = dispatchTouch(button, "touchmove", [{ x: 3, y: 4 }], {
      time: 120,
    });

    expect(onTouch.mock.calls[0][0]).toBe(event);
    expect(event).toHaveProperty("touches", [{ clientX: 3, clientY: 4 }]);
    expect(event.timeStamp).toBe(120);
    expect(event.defaultPrevented).toBe(true);
  });

  it("makes an event nobody can take, as a browser does while it scrolls", () => {
    const event = dispatchTouch(document.body, "touchmove", [], {
      cancelable: false,
    });

    expect(event.cancelable).toBe(false);
  });
});
