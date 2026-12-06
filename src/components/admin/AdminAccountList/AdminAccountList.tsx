import { Input } from "@gi-org-pl/athena";
import type { MessageDescriptor } from "@lingui/core";
import { useLingui } from "@lingui/react/macro";

import searchIcon from "@/assets/icons/search.svg";
import {
  ACCOUNT_ROLE_LABELS,
  ACCOUNT_STATUS_LABELS,
  ADMIN_ACCOUNT_SEARCH_MAX_LENGTH,
} from "@/constants/admin";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import { AdminAccountFilterSelect } from "./AdminAccountFilterSelect/AdminAccountFilterSelect";
import type { AdminAccountListProps } from "./AdminAccountList.types";
import { AdminAccountListBody } from "./AdminAccountListBody/AdminAccountListBody";
import { toFilterOptions } from "./utils/toFilterOptions";

// The accounts of the panel: a search by e-mail or name, the status and the
// role as two selects beside it, and the accounts of the page. On a phone
// the search takes the row and the selects share the next one.
export const AdminAccountList = ({
  outcome,
  isUpdating,
  filters,
  onSearchChange,
  onStatusChange,
  onRoleChange,
  onPageChange,
  onRetry,
}: AdminAccountListProps) => {
  const { t, i18n } = useLingui();
  const translate = (label: MessageDescriptor) => i18n._(label);

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="grid w-full grid-cols-2 gap-3 md:grid-cols-[minmax(0,1fr)_12rem_12rem]">
        <div className="col-span-2 md:col-span-1">
          <Input
            type="search"
            aria-label={t`Szukaj konta po e-mailu lub imieniu`}
            placeholder={t`Szukaj po e-mailu lub imieniu`}
            maxLength={ADMIN_ACCOUNT_SEARCH_MAX_LENGTH}
            value={filters.search}
            onChange={onSearchChange}
            LeftIcon={
              <span
                aria-hidden
                className={`${ICON_MASK_CLASS_NAME} size-4 bg-gi-primary/60 mask-contain`}
                style={getIconMaskStyle(searchIcon)}
              />
            }
          />
        </div>
        <AdminAccountFilterSelect
          label={t`Status`}
          options={toFilterOptions(
            ACCOUNT_STATUS_LABELS,
            t`Każdy status`,
            translate,
          )}
          value={filters.status}
          onChange={onStatusChange}
        />
        <AdminAccountFilterSelect
          label={t`Rola`}
          options={toFilterOptions(
            ACCOUNT_ROLE_LABELS,
            t`Każda rola`,
            translate,
          )}
          value={filters.role}
          onChange={onRoleChange}
        />
      </div>
      <AdminAccountListBody
        outcome={outcome}
        isUpdating={isUpdating}
        filters={filters}
        onPageChange={onPageChange}
        onRetry={onRetry}
      />
    </div>
  );
};
