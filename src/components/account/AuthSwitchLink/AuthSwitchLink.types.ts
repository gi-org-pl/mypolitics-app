interface AuthSwitchBase {
  question: string;
  label: string;
}

// A link to another page, or a button that changes the card in place.
export type AuthSwitchLinkProps = AuthSwitchBase &
  (
    | { to: string; onFollow?: () => void } // the dialog closes as the person goes on
    | { to?: never; onPress: () => void }
  );
