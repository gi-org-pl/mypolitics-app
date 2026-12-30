// The values of a comma list that are options, once each, in the order of
// the options.
export const readChosenOptions = <Value extends string>(
  value: string | null,
  options: readonly { value: Value }[],
): Value[] => {
  const chosen = new Set((value ?? "").split(","));

  return options
    .filter((option) => chosen.has(option.value))
    .map((option) => option.value);
};
