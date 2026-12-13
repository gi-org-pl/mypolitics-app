import { toLibraryKind } from "./toLibraryKind";

// Whether an address is a party logo of the asset library.
export const isPartyLogo = (address?: string | null): boolean =>
  toLibraryKind(address) === "party";
