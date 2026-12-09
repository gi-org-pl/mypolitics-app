type HandlerSet = Readonly<
  Record<string, ((event: never) => void) | undefined>
>;

// The event handlers of several hooks that go on one element, as one set:
// each handler calls the handlers of that name of every set, in the order
// of the sets, with the same event.
export const mergeHandlers = <Handlers extends HandlerSet>(
  ...sets: readonly Handlers[]
): Handlers => {
  const names = new Set(sets.flatMap((set) => Object.keys(set)));

  return Object.fromEntries(
    [...names].map((name) => [
      name,
      (event: never) => {
        for (const set of sets) set[name]?.(event);
      },
    ]),
  ) as Handlers;
};
