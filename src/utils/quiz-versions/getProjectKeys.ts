// What tells which quiz a version is of.
interface Version {
  id: string;
  previousVersionId?: string; // the version it was made from
  card?: { projectId?: string };
}

// The project of each quiz by its id. The API names the project on the card,
// which only some lists and some people get; without it a version belongs
// with the one it was made from, and a quiz made from none is a project of
// its own.
export const getProjectKeys = (
  versions: readonly Version[],
): ReadonlyMap<string, string> => {
  const byId = new Map(versions.map((version) => [version.id, version]));

  const toKey = (version: Version, passed: readonly string[]): string => {
    if (version.card?.projectId) return version.card.projectId;

    const previous =
      version.previousVersionId === undefined ||
      passed.includes(version.previousVersionId)
        ? undefined
        : byId.get(version.previousVersionId);

    return previous ? toKey(previous, [...passed, version.id]) : version.id;
  };

  return new Map(versions.map((version) => [version.id, toKey(version, [])]));
};
