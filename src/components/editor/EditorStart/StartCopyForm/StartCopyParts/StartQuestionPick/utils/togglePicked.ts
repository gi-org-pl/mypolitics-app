// The picked ids with one id added or taken away, in the order of all ids.
export const togglePicked = (
  allIds: readonly string[],
  picked: readonly string[],
  id: string,
): string[] => {
  const isPicked = picked.includes(id);

  return allIds.filter((each) =>
    each === id ? !isPicked : picked.includes(each),
  );
};
