import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { SWIPE_SCROLL_REST_MS } from "@/constants/survey-swipe";
import { mockResizeObserver } from "@/utils/vitest/mockResizeObserver";

import { holdPageScroll } from "./holdPageScroll";

const SCREEN_HEIGHT = 700;
const SWIPED = "pinch-zoom";
const SCROLLED = "pan-y pinch-zoom";

const root = document.documentElement;

// A card in its place on the page, which stands so on the screen (px).
const createCard = (top: number, height: number) => {
  const place = document.body.appendChild(document.createElement("div"));
  const card = place.appendChild(document.createElement("div"));
  let box = new DOMRect(20, top, 360, height);

  place.getBoundingClientRect = () => box;

  return {
    card,
    setBox: (nextTop: number, nextHeight: number) => {
      box = new DOMRect(20, nextTop, 360, nextHeight);
    },
  };
};

const stubViewport = () => {
  const viewport = Object.assign(new EventTarget(), {
    scale: 1,
    height: SCREEN_HEIGHT,
  });

  vi.stubGlobal("visualViewport", viewport);

  return viewport;
};

describe("holdPageScroll()", () => {
  let resize: (height: number) => void;

  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal("innerHeight", SCREEN_HEIGHT);
    resize = mockResizeObserver().resize;
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    document.body.replaceChildren();
  });

  it("keeps the page still under a card that is all in sight", () => {
    const { card } = createCard(100, 500);
    const scroll = holdPageScroll(card, true);

    expect(scroll.isHeld()).toBe(true);
    expect(card.style.touchAction).toBe(SWIPED);
    scroll.release();
  });

  it.each([
    ["the end of the card is out of sight", 100, 700],
    ["its beginning is out of sight", -200, 700],
  ])("lets the page scroll while %s", (_, top, height) => {
    const { card } = createCard(top, height);
    const scroll = holdPageScroll(card, true);

    expect(scroll.isHeld()).toBe(false);
    expect(card.style.touchAction).toBe(SCROLLED);
    scroll.release();
  });

  it("lets the page scroll under a card that only goes sideways", () => {
    const { card } = createCard(100, 500);
    const scroll = holdPageScroll(card, false);

    expect(scroll.isHeld()).toBe(false);
    expect(card.style.touchAction).toBe(SCROLLED);
    scroll.release();
  });

  it("decides again when the card grows", () => {
    const { card, setBox } = createCard(100, 500);
    const scroll = holdPageScroll(card, true);

    setBox(100, 900);
    resize(900);

    expect(scroll.isHeld()).toBe(false);
    expect(card.style.touchAction).toBe(SCROLLED);
    scroll.release();
  });

  it("leaves a moving page alone until it has come to rest", () => {
    const { card, setBox } = createCard(200, 600);
    const scroll = holdPageScroll(card, true);

    setBox(80, 600);
    window.dispatchEvent(new Event("scroll"));
    expect(scroll.isHeld()).toBe(false);
    expect(card.style.touchAction).toBe(SCROLLED);

    vi.advanceTimersByTime(SWIPE_SCROLL_REST_MS - 50);
    window.dispatchEvent(new Event("scroll"));
    vi.advanceTimersByTime(SWIPE_SCROLL_REST_MS - 50);
    expect(scroll.isHeld()).toBe(false);

    vi.advanceTimersByTime(50);
    expect(scroll.isHeld()).toBe(true);
    expect(card.style.touchAction).toBe(SWIPED);
    scroll.release();
  });

  it("gives a page that is zoomed in back to one finger", () => {
    const viewport = stubViewport();
    const { card } = createCard(100, 500);
    const scroll = holdPageScroll(card, true);

    viewport.scale = 2;
    viewport.dispatchEvent(new Event("resize"));

    expect(scroll.isHeld()).toBe(false);
    expect(card.style.touchAction).toBe("auto");
    scroll.release();
  });

  it("keeps the page from being pulled, and gives everything back", () => {
    const { card } = createCard(100, 500);
    const scroll = holdPageScroll(card, true);

    expect(root.style.overscrollBehaviorY).toBe("none");

    scroll.release();
    window.dispatchEvent(new Event("scroll"));
    vi.runAllTimers();

    expect(root.style.overscrollBehaviorY).toBe("");
    expect(card.style.touchAction).toBe("");
  });
});
