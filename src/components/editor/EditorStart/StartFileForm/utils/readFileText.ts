// The text of a chosen file, with its name; `isUnreadable` when the browser
// could not read it (removed, locked, not a text); nothing when no file was
// chosen.
export const readFileText = async (
  files: FileList | null,
): Promise<
  | { text: string; name: string }
  | { name: string; isUnreadable: true }
  | undefined
> => {
  const file = files?.[0];

  if (!file) return undefined;

  try {
    return { text: await file.text(), name: file.name };
  } catch {
    return { name: file.name, isUnreadable: true };
  }
};
