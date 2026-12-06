// Whether another orientation already has this name: the same words, in any
// case and with any spaces around them. An empty name is never taken.
export const isNameTaken = (
  name: string,
  takenNames: readonly string[],
): boolean => {
  const wanted = name.trim().toLocaleLowerCase();

  return (
    wanted !== "" &&
    takenNames.some((taken) => taken.trim().toLocaleLowerCase() === wanted)
  );
};
