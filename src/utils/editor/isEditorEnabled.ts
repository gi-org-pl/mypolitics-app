// Whether this build has the quiz editor: only with `VITE_EDITOR=true` (dev
// site, `yarn dev`, end-to-end tests). Without it the editor's pages answer
// as an address the app does not have.
export const isEditorEnabled = (): boolean =>
  import.meta.env.VITE_EDITOR === "true";
