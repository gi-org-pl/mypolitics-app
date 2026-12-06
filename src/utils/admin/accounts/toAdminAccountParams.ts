import type { AdminAccountFilters } from "@/types/admin";

// The query of the account list: each filter left out when it lets every
// account through, and the first page left out, so the plain address is the
// first page of every account.
export const toAdminAccountParams = ({
  search,
  status,
  role,
  page,
}: AdminAccountFilters): URLSearchParams => {
  const params = new URLSearchParams();

  if (search) params.set("q", search);
  if (status) params.set("status", status.toLowerCase());
  if (role) params.set("role", role.toLowerCase());
  if (page > 1) params.set("page", String(page));

  return params;
};
