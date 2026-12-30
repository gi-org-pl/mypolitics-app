import type { Spring, SpringState } from "@/types/survey-swipe";

const STEP_SECONDS = 1 / 240;

// Moves a value on a spring some seconds on, towards `target`. It is worked
// out in steps of a fixed length, so a slow frame cannot throw it.
export const stepSpring = (
  { position, velocity }: SpringState,
  target: number,
  { stiffness, damping }: Spring,
  seconds: number,
): SpringState => {
  const state = { position, velocity };

  for (let left = seconds; left > 0; left -= STEP_SECONDS) {
    const step = Math.min(left, STEP_SECONDS);

    state.velocity +=
      (stiffness * (target - state.position) - damping * state.velocity) * step;
    state.position += state.velocity * step;
  }

  return state;
};
