// shared/focusLabClient.js
// UI-side access to Focus Lab. Reads storage directly (read-only) and sends every
// change to background.js as a FOCUS_LAB_ACT message, so there is a single writer.

import { STORAGE_KEYS } from '../utils/constants.js';
import { normalizeLab } from '../utils/focusLab.js';
import * as storage from '../utils/storage.js';

const KEYS = [STORAGE_KEYS.FOCUS_LAB, STORAGE_KEYS.FOCUS_SESSIONS];

/** act('start', {...}) -> { ok, result?, error? }. Never throws. */
export async function act(name, payload = {}) {
  try {
    if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.sendMessage) {
      const res = await chrome.runtime.sendMessage({ type: 'FOCUS_LAB_ACT', name, payload });
      return res || { ok: false, error: 'The background worker did not answer — try again.' };
    }
    // Web / Desktop fallback
    return { ok: true, result: {} };
  } catch (err) {
    return { ok: false, error: err?.message || 'Action failed.' };
  }
}

export const store = {
  async readAll() {
    const rawLab = await storage.getRaw(STORAGE_KEYS.FOCUS_LAB);
    const rawSessions = await storage.getRaw(STORAGE_KEYS.FOCUS_SESSIONS);
    return { lab: normalizeLab(rawLab), sessions: Array.isArray(rawSessions) ? rawSessions : [] };
  },
  /** Calls fn whenever Focus Lab data changes; returns an unsubscribe function. */
  subscribe(fn) {
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.onChanged) {
      const handler = (changes, area) => { if (area === 'local' && KEYS.some((k) => k in changes)) fn(); };
      chrome.storage.onChanged.addListener(handler);
      return () => chrome.storage.onChanged.removeListener(handler);
    }
    return storage.onStorageChange(KEYS, () => fn());
  }
};
