// The id the heading of a category carries in the list and in the open
// category, so that it travels from one place to the other (`MotionSwap`).
export const getCategoryMotionId = (key: string): string => `category-${key}`;
