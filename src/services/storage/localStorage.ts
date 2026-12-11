import type { StorageResult } from './storage.types';

export const storage = {
  get(key: string): StorageResult<string | null> {
    try {
      return {
        success: true,
        data: window.localStorage.getItem(key),
      };
    } catch {
      return {
        success: false,
        error: 'Unable to retrieve stored data.',
      };
    }
  },

  set(key: string, value: string): StorageResult<void> {
    try {
      window.localStorage.setItem(key, value);

      return {
        success: true,
        data: undefined,
      };
    } catch {
      return {
        success: false,
        error: 'Unable to save data.',
      };
    }
  },

  remove(key: string): StorageResult<void> {
    try {
      window.localStorage.removeItem(key);

      return {
        success: true,
        data: undefined,
      };
    } catch {
      return {
        success: false,
        error: 'Unable to remove stored data.',
      };
    }
  },
};
