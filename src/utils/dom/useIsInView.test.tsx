import { act, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { useIsInView } from "./useIsInView";

type Callback = (entries: { isIntersecting: boolean }[]) => void;

// A stand-in IntersectionObserver whose sightings a test reports.
const mockIntersectionObserver = () => {
  const observers: { callback: Callback; isDisconnected: boolean }[] = [];

  vi.stubGlobal(
    "IntersectionObserver",
    class {
      private readonly record;

      constructor(callback: Callback) {
        this.record = { callback, isDisconnected: false };
        observers.push(this.record);
      }

      observe() {}

      disconnect() {
        this.record.isDisconnected = true;
      }
    },
  );

  return observers;
};

const Probe = () => {
  const [ref, isInView] = useIsInView<HTMLDivElement>();

  return <div ref={ref}>{isInView ? "in view" : "away"}</div>;
};

describe("useIsInView()", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("before the browser has said", () => {
    it("is not in view", () => {
      mockIntersectionObserver();

      const { container } = render(<Probe />);

      expect(container).toHaveTextContent("away");
    });
  });

  describe("when the element comes on screen and leaves it again", () => {
    it("follows it both ways", () => {
      const observers = mockIntersectionObserver();
      const { container } = render(<Probe />);

      act(() => observers[0]?.callback([{ isIntersecting: true }]));
      expect(container).toHaveTextContent("in view");

      act(() => observers[0]?.callback([{ isIntersecting: false }]));
      expect(container).toHaveTextContent("away");
    });
  });

  describe("when several reports arrive at once", () => {
    it("is where the last one says", () => {
      const observers = mockIntersectionObserver();
      const { container } = render(<Probe />);

      act(() =>
        observers[0]?.callback([
          { isIntersecting: false },
          { isIntersecting: true },
        ]),
      );
      expect(container).toHaveTextContent("in view");

      act(() =>
        observers[0]?.callback([
          { isIntersecting: true },
          { isIntersecting: false },
        ]),
      );
      expect(container).toHaveTextContent("away");
    });
  });

  describe("given a report without an entry", () => {
    it("counts the element as away", () => {
      const observers = mockIntersectionObserver();
      const { container } = render(<Probe />);

      act(() => observers[0]?.callback([{ isIntersecting: true }]));
      act(() => observers[0]?.callback([]));

      expect(container).toHaveTextContent("away");
    });
  });

  describe("when the component goes away", () => {
    it("stops observing", () => {
      const observers = mockIntersectionObserver();
      const { unmount } = render(<Probe />);

      unmount();

      expect(observers[0]?.isDisconnected).toBe(true);
    });
  });

  describe("given a browser without IntersectionObserver", () => {
    it("counts the element as on screen", () => {
      vi.stubGlobal("IntersectionObserver", undefined);

      const { container } = render(<Probe />);

      expect(container).toHaveTextContent("in view");
    });
  });
});
