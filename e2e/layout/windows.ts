// The two windows the happy paths of the home page and the quiz lists run
// in: a phone and a laptop. A scenario that behaves differently on them asks
// `isPhone`.
export interface TestWindow {
  label: string;
  name: "phone" | "laptop";
  size: { width: number; height: number };
  isPhone: boolean;
}

export const PHONE_WINDOW: TestWindow = {
  label: "phone, 360 px",
  name: "phone",
  size: { width: 360, height: 740 },
  isPhone: true,
};

export const LAPTOP_WINDOW: TestWindow = {
  label: "laptop, 1280 px",
  name: "laptop",
  size: { width: 1280, height: 900 },
  isPhone: false,
};

export const HAPPY_PATH_WINDOWS = [PHONE_WINDOW, LAPTOP_WINDOW];
