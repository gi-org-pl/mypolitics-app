import type { AdminNoticeProps } from "./AdminNotice.types";

// One line about the last step of a view of the panel, read out when it
// appears.
export const AdminNotice = ({ text }: AdminNoticeProps) => (
  <p
    role="status"
    className="rounded-2xl bg-gi-ash px-4 py-3 text-sm leading-5 font-bold"
  >
    {text}
  </p>
);
