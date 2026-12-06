import type { TurnstileWidgetProps } from "./TurnstileWidget.types";
import { useTurnstile } from "./utils/useTurnstile";

// The place of Cloudflare's Turnstile widget in the registration form: the
// widget itself is drawn by Cloudflare, in its own frame, 300 by 65 px.
export const TurnstileWidget = (props: TurnstileWidgetProps) => {
  const containerRef = useTurnstile(props);

  return (
    <div ref={containerRef} className="flex min-h-[65px] justify-center" />
  );
};
