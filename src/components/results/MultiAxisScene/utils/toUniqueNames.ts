interface NameChoice {
  name: string;
  fullName: string; // used when another thing has the same name
}

// One name for each thing, never the same twice: the full names where the
// short ones repeat, and a number where the full ones do.
export const toUniqueNames = (choices: readonly NameChoice[]): string[] => {
  const names = choices.map(({ name, fullName }, index) =>
    choices.some((other, place) => place !== index && other.name === name)
      ? fullName
      : name,
  );
  const taken = new Set(names);
  const used = new Set<string>();

  return names.map((name) => {
    let unique = name;

    for (let number = 2; used.has(unique); number += 1) {
      const numbered = `${name} (${number})`;

      if (!taken.has(numbered)) unique = numbered;
    }

    used.add(unique);

    return unique;
  });
};
