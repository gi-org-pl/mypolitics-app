import { TEXT_LINK_CLASS_NAME } from "@/constants/link";
import type { AuthNoticeProps } from "./AuthNotice.types";

// What happened to the last request of an account screen, in a box above the
// form: red for what went wrong, green for what was done. It is an alert, so
// it is announced when it appears. An action - a button that looks like a
// link - may stand under the text.
export const AuthNotice = ({
  title,
  text,
  tone = "error",
  action,
}: AuthNoticeProps) => (
  <div
    role="alert"
    className={`flex flex-col items-start gap-0.5 rounded-2xl border bg-white px-4 py-3 text-left text-sm leading-5 wrap-break-word ${tone === "error" ? "border-gi-red text-gi-red" : "border-gi-green text-gi-primary"}`}
  >
    <p className="font-bold">{title}</p>
    {text && <p>{text}</p>}
    {action && (
      <button
        type="button"
        disabled={action.isBusy}
        aria-busy={action.isBusy || undefined}
        className={`mt-1 p-0 text-left text-sm leading-5 font-bold disabled:opacity-40 ${TEXT_LINK_CLASS_NAME}`}
        onClick={action.onPress}
      >
        {action.label}
      </button>
    )}
  </div>
);
