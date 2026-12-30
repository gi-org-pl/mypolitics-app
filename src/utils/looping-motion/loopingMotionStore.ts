// The places on the page that move by themselves in a loop: how many are
// mounted now, and who follows that number.
export const loopingMotionStore = {
  count: 0,
  listeners: new Set<() => void>(),
};
