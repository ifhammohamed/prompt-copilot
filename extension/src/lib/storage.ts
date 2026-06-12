/**
 * Storage helper for Chrome extension
 */

const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  CACHED_PROMPTS: 'cached_prompts',
  CACHED_CATEGORIES: 'cached_categories',
  USER_PREFERENCES: 'user_preferences',
  LAST_SYNC: 'last_sync',
  THEME: 'theme',
} as const;

type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];

/**
 * Get value from Chrome storage
 */
export async function getStorage<T>(key: StorageKey): Promise<T | null> {
  return new Promise((resolve) => {
    chrome.storage.local.get([key], (result) => {
      resolve(result[key] ?? null);
    });
  });
}

/**
 * Set value in Chrome storage
 */
export async function setStorage<T>(key: StorageKey, value: T): Promise<void> {
  return new Promise((resolve) => {
    chrome.storage.local.set({ [key]: value }, resolve);
  });
}

/**
 * Remove value from Chrome storage
 */
export async function removeStorage(key: StorageKey): Promise<void> {
  return new Promise((resolve) => {
    chrome.storage.local.remove([key], resolve);
  });
}

/**
 * Clear all extension storage
 */
export async function clearStorage(): Promise<void> {
  return new Promise((resolve) => {
    chrome.storage.local.clear(resolve);
  });
}

export { STORAGE_KEYS };
