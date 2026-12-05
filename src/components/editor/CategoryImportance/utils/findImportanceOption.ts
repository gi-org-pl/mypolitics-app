// The preset a value is, within `tolerance`, or nothing for any other value.
export const findImportanceOption = <Option extends { value: number }>(
  value: number,
  options: readonly Option[],
  tolerance: number,
): Option | undefined =>
  options.find((option) => Math.abs(option.value - value) < tolerance);
