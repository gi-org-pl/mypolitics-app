// The legal forms an organisation's name starts with, which its initials
// leave out.
const LEGAL_FORMS = new Set(["fundacja", "stowarzyszenie", "związek"]);

// The initials that stand in for an author's picture: the first letters of
// the first two words of its name that are not a legal form.
export const toAuthorInitials = (name: string): string => {
  const words = name.split(/\s+/).filter(Boolean);
  const named = words.filter((word) => !LEGAL_FORMS.has(word.toLowerCase()));

  return (named.length > 0 ? named : words)
    .slice(0, 2)
    .map((word) => Array.from(word)[0]?.toUpperCase() ?? "")
    .join("");
};
