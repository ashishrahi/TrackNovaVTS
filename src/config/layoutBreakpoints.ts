/** Desktop: sidebar is persistent; at or below this width, use mobile drawer behavior. */
export const SIDEBAR_DESKTOP_MIN_PX = 1024;

export const sidebarNarrowMql = `(max-width: ${SIDEBAR_DESKTOP_MIN_PX - 0.02}px)`;

const STORAGE_KEY = "vts.sidebar.desktopExpanded";

export function getSidebarNarrowFromWindow(): boolean {
  if (typeof window === "undefined") return false;
  return window.innerWidth < SIDEBAR_DESKTOP_MIN_PX;
}

/**
 * `true` = full width / expanded, `false` = mini. Only meaningful on desktop; ignored for persistence on mobile.
 */
export function readDesktopSidebarExpanded(): boolean {
  if (typeof window === "undefined") return true;
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw === "true") return true;
  if (raw === "false") return false;
  return true;
}

export function writeDesktopSidebarExpanded(expanded: boolean): void {
  try {
    localStorage.setItem(STORAGE_KEY, expanded ? "true" : "false");
  } catch {
    // ignore
  }
}

/**
 * Synchronous first paint: mobile closed; desktop from storage or default open.
 */
export function getInitialSidebarExpandedForPaint(): boolean {
  if (typeof window === "undefined") return true;
  if (getSidebarNarrowFromWindow()) return false;
  return readDesktopSidebarExpanded();
}
