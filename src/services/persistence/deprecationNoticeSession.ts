const SEEN_STORAGE_KEY = 'aurea:deprecation-notice-seen';

// Storage can be blocked by the browser, so keep an in-memory copy too.
let seenThisPageLoad = false;

export function hasSeenDeprecationNotice(): boolean {
  if (seenThisPageLoad) return true;
  try {
    return window.sessionStorage.getItem(SEEN_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function markDeprecationNoticeSeen(): void {
  seenThisPageLoad = true;
  try {
    window.sessionStorage.setItem(SEEN_STORAGE_KEY, 'true');
  } catch {
    // The in-memory flag still covers this page load.
  }
}
