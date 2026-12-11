// A whole number from `min` to `max`, both included, each as likely as any
// other. `random` gives a number in [0, 1); it is Math.random unless a test
// seeds it.
export const getRandomInteger = (
  min: number,
  max: number,
  random: () => number = Math.random,
): number => min + Math.floor(random() * (max - min + 1));
