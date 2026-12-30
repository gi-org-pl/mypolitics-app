// Runs one movement at a time, a step per frame of the screen, until the step
// says it is over. A new movement takes the place of the one under way.
export const createFrameLoop = () => {
  let request: number | undefined;

  const stop = () => {
    if (request !== undefined) cancelAnimationFrame(request);
    request = undefined;
  };

  // `step` is told the seconds since the frame before - none in its first
  // frame - and answers whether there is more to come.
  const run = (step: (seconds: number) => boolean) => {
    let before: number | undefined;

    const onFrame = (now: number) => {
      const seconds = before === undefined ? 0 : (now - before) / 1000;

      before = now;
      request = undefined;

      if (step(seconds)) request = requestAnimationFrame(onFrame);
    };

    stop();
    request = requestAnimationFrame(onFrame);
  };

  return { run, stop };
};
