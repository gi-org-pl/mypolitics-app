import { Avatar } from "@gi-org-pl/athena";

import { getInitials } from "@/utils/auth/getInitials";

import type { AccountAvatarProps } from "./AccountAvatar.types";

// The person's avatar: a photo, or their initials when there is none or it
// fails to load (Athena falls back by itself). The initials are the app's
// (getInitials), handed to Athena as two one-letter words so that it draws
// exactly those. The avatar is decoration: the name always stands next to
// it.
export const AccountAvatar = ({
  displayName,
  avatarUrl,
  size,
  className = "",
}: AccountAvatarProps) => (
  <Avatar
    src={avatarUrl}
    name={Array.from(getInitials(displayName)).join(" ")}
    fallback="initials"
    size={size}
    role={undefined}
    aria-label={undefined}
    aria-hidden="true"
    className={className}
  />
);
