export interface SignOutEverywhereModalProps {
  isOpen: boolean;
  isBusy: boolean; // the request is on the way
  error?: string; // why the last try did not sign out
  onConfirm: () => void;
  onCancel: () => void;
}
