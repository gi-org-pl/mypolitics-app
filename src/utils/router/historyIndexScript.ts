// Numbers the entry of the page in the history of the tab while the HTML is
// parsed. React Router keeps that number in the entry's state (`idx`) and
// writes a missing one when it starts. By then a visitor may have followed a
// link, and in WebKit a write to the history gives up the page that is on its
// way. The condition is the router's own: a number already there stays.
export const HISTORY_INDEX_SCRIPT =
  'if(history.state?.idx==null)history.replaceState({...history.state,idx:0},"")';
