export interface AdminGoogleRequiredProps {
  isWaiting?: boolean; // the page is on its way to Google
  onContinue: () => void;
}
