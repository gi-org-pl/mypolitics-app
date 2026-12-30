import { getHeightAnimations } from "./getHeightAnimations";

// Tells whether a change of the height of `content` belongs to a movement
// that something inside is already animating. The answer is also yes for the
// last step of that movement: in the frame it ends in, nothing is animating
// any more when the new height is seen, and if that frame was drawn late the
// step is long enough to pass for a change of its own. A movement that was
// called off has no last step: what comes after it is a new change.
export const createHeightFollower = (content: Element): (() => boolean) => {
  const followed = new WeakSet<Animation>();
  let endings = 0;

  const follow = (movement: Animation) => {
    if (followed.has(movement)) return;

    followed.add(movement);
    movement.finished.then(
      () => {
        endings += 1;
        // The first of the two may still come before the layout of the frame
        // the movement ends in.
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            endings -= 1;
          }),
        );
      },
      () => undefined,
    );
  };

  return () => {
    const movements = getHeightAnimations(content);

    movements.forEach(follow);

    return movements.length > 0 || endings > 0;
  };
};
