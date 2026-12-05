// Whether a list stands behind an open dialog: a dialog is on the page and
// the list is not inside it. Keys then belong to the dialog.
export const isBehindDialog = (list: Element): boolean =>
  [...document.querySelectorAll('[role="dialog"], [role="alertdialog"]')].some(
    (dialog) => !dialog.contains(list),
  );
