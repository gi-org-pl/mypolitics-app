import { readBlobBytes } from "./readBlobBytes";

// The text of a chosen file, with its name; `isUnreadable` when the browser
// could not read it (removed, locked) or it is not text in UTF-8, which
// would come out with some letters lost; nothing when no file was chosen.
export const readFileText = async (
  files: ArrayLike<File> | null,
): Promise<
  | { text: string; name: string }
  | { name: string; isUnreadable: true }
  | undefined
> => {
  const file = files?.[0];

  if (!file) return undefined;

  try {
    const text = new TextDecoder("utf-8", { fatal: true }).decode(
      await readBlobBytes(file),
    );

    return { text, name: file.name };
  } catch {
    return { name: file.name, isUnreadable: true };
  }
};
