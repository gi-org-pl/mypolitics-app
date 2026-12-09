import { PATHS } from "@/constants/paths";

// Whether an address belongs to the educational section: its landing or a
// page under it, not an address that only starts with the same letters.
export const isEduPath = (pathname: string): boolean =>
  pathname === PATHS.edu || pathname.startsWith(`${PATHS.edu}/`);
