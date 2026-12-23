import { act, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { useIsNearViewOnce } from "./useIsNearViewOnce";

type Callback = (entries: { isIntersecting: boolean }[]) => void;

interface ObserverRecord {
  callback: Callback;
  options?: IntersectionObserverInit;
  isDisconnected: boolean;
}

// A stand-in IntersectionObserver whose sightings a test reports.
const mockIntersectionObserver = () => {
  const observers: ObserverRecord[] = [];

  vi.stubGlobal(
    "IntersectionObserver",
    class {
      private readonly record: ObserverRecord;

      constructor(callback: Callback, options?: IntersectionObserverInit) {
        this.record = { callback, options, isDisconnected: false };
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
  const [ref, isNear] = useIsNearViewOnce<HTMLDivElement>();

  return <div ref={ref}>{isNear ? "near" : "far"}</div>;
};

describe("useIsNearViewOnce()", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("before the browser has said", () => {
    it("is not near, and watches the element with a margin around the screen", () => {
      const observers = mockIntersectionObserver();

      const { container } = render(<Probe />);

      expect(container).toHaveTextContent("far");
      expect(observers[0]?.options?.rootMargin).toBe("600px 0px");
    });
  });

  describe("when the browser reports the element outside the margin", () => {
    it("stays not near", () => {
      const observers = mockIntersectionObserver();
      const { container } = render(<Probe />);

      act(() => observers[0]?.callback([{ isIntersecting: false }]));

      expect(container).toHaveTextContent("far");
    });
  });

  describe("when the element comes within the margin", () => {
    it("is near from then on and stops watching", () => {
      const observers = mockIntersectionObserver();
      const { container } = render(<Probe />);

      act(() => observers[0]?.callback([{ isIntersecting: true }]));

      expect(container).toHaveTextContent("near");
      expect(observers.every((observer) => observer.isDisconnected)).toBe(true);
    });
  });

  describe("when the page scrolls to the element before the first report arrives", () => {
    it("is near, as the later of the two reports says", () => {
      const observers = mockIntersectionObserver();
      const { container } = render(<Probe />);

      act(() =>
        observers[0]?.callback([
          { isIntersecting: false },
          { isIntersecting: true },
        ]),
      );

      expect(container).toHaveTextContent("near");
    });
  });

  describe("given a browser without IntersectionObserver", () => {
    it("counts the element as near", () => {
      vi.stubGlobal("IntersectionObserver", undefined);

      const { container } = render(<Probe />);

      expect(container).toHaveTextContent("near");
    });
  });

  describe("when the component goes away", () => {
    it("stops watching", () => {
      const observers = mockIntersectionObserver();
      const { unmount } = render(<Probe />);

      unmount();

      expect(observers[0]?.isDisconnected).toBe(true);
    });
  });
});
