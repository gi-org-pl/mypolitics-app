import { Link } from "react-router";
import { SWITCH_CLASS_NAME } from "./AuthSwitchLink.constants";
import type { AuthSwitchLinkProps } from "./AuthSwitchLink.types";

// The way to the other account card - "Nie masz konta?" over "Załóż konto" -
// a question and, under it, the quiet pill of the full width: a link to
// another page, or a button that changes the card in place.
export const AuthSwitchLink = (props: AuthSwitchLinkProps) => (
  <div className="flex flex-col items-stretch gap-1">
    {props.question && (
      <p className="text-center text-sm leading-5">{props.question}</p>
    )}
    {props.to === undefined ? (
      <button
        type="button"
        className={SWITCH_CLASS_NAME}
        onClick={props.onPress}
      >
        {props.label}
      </button>
    ) : (
      <Link
        to={props.to}
        className={SWITCH_CLASS_NAME}
        onClick={props.onFollow}
      >
        {props.label}
      </Link>
    )}
  </div>
);
