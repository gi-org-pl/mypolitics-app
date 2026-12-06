export interface TurnstileWidgetProps {
  siteKey: string;
  language: string; // the widget's language, as the page's
  resetKey: number; // a new value resets the widget for a new token
  onTokenChange: (token: string | undefined) => void;
  onUnavailable: () => void;
}
