// The text of a chosen file, with its name; nothing when no file was chosen.
export const readFileText = async (
  files: FileList | null,
): Promise<{ text: string; name: string } | undefined> => {
  const file = files?.[0];

  return file ? { text: await file.text(), name: file.name } : undefined;
};
