// The choices of the step menu, in the order of the scale with the custom
// answer (null) in its middle: the agreeing steps, the custom answer, the
// disagreeing steps.
export const getStepChoices = (steps: readonly string[]) => {
  const middle = Math.ceil(steps.length / 2);

  return [...steps.slice(0, middle), null, ...steps.slice(middle)];
};
