// The token of an e-mail link (`#token=<token>`), or nothing when the
// address has none. The token stands in the hash so that it never reaches a
// server log.
export const readHashToken = (hash: string): string | undefined => {
  const token = new URLSearchParams(hash.replace(/^#/, "")).get("token");
  const trimmed = token?.trim();

  return trimmed ? trimmed : undefined;
};
