/**
 * State persistence via localStorage
 */
import { STORAGE_KEYS } from './constants.js';
import { state } from './state.js';

/**
 * Persist current app state to localStorage
 */
export function persistState() {
  try {
    const keep = {
      format: state.format,
      endpoint: state.endpoint,
      apiKey: state.apiKey,
      model: state.model,
      temperature: state.temperature,
      maxTokens: state.maxTokens,
      topP: state.topP,
      stopSequences: state.stopSequences,
    };
    localStorage.setItem(STORAGE_KEYS.KEY, JSON.stringify(keep));
  } catch {
    // localStorage unavailable — silently ignore
  }
}

/**
 * Restore app state from localStorage
 */
export function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.KEY));
    if (saved) Object.assign(state, saved);
  } catch {
    // corrupted or unavailable — use defaults
  }
}

/**
 * Load request history from localStorage
 * @returns {Array} history entries
 */
export function loadHistory() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.HISTORY)) || [];
  } catch {
    return [];
  }
}

/**
 * Save request history to localStorage
 * @param {Array} history - history entries to save
 */
export function saveHistory(history) {
  try {
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
  } catch {
    // quota exceeded — trim and retry
    try {
      if (history.length > 25) {
        history.length = 25;
        localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
      }
    } catch {
      // still failing — give up silently
    }
  }
}
