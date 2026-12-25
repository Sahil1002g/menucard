const KEYS = {
  lastPage: 'hotel-pavitram-last-page',
  soundEnabled: 'hotel-pavitram-sound-enabled',
  favourites: 'hotel-pavitram-favourites',
} as const;

export function loadLastPage(): number {
  try {
    const raw = window.localStorage.getItem(KEYS.lastPage);
    if (!raw) return 0;
    const parsed = Number.parseInt(raw, 10);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

export function saveLastPage(pageIndex: number): void {
  try {
    window.localStorage.setItem(KEYS.lastPage, String(pageIndex));
  } catch {
    // ignore storage quota/privacy mode errors
  }
}

/** Sound defaults to OFF (false) until the customer explicitly turns it on. */
export function loadSoundSetting(): boolean {
  try {
    return window.localStorage.getItem(KEYS.soundEnabled) === 'true';
  } catch {
    return false;
  }
}

export function saveSoundSetting(enabled: boolean): void {
  try {
    window.localStorage.setItem(KEYS.soundEnabled, String(enabled));
  } catch {
    // ignore
  }
}

export function loadFavourites(): string[] {
  try {
    const raw = window.localStorage.getItem(KEYS.favourites);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function saveFavourites(slugs: string[]): void {
  try {
    window.localStorage.setItem(KEYS.favourites, JSON.stringify(slugs));
  } catch {
    // ignore
  }
}
