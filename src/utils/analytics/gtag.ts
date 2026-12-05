// Sends a command to Google Tag Manager the way its own `gtag` does: the
// arguments object itself goes on the queue, which is what GTM recognises
// as a command (an array would be read as data).
export function gtag(..._command: unknown[]): void {
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push(arguments);
}
