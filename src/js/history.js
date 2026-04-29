/**
 * Request history management
 */
import { state } from './state.js';
import { loadHistory, saveHistory, persistState } from './persistence.js';
import { pushStateToForm, updateFormatUI, renderResponse, renderHistory } from './ui/render.js';
import { toast } from './helpers.js';

/**
 * Add current successful request to history
 */
export function addHistoryEntry() {
  if (!state.responseData || state.responseData.error) return;

  const history = loadHistory();
  history.unshift({
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    ts: new Date().toISOString(),
    format: state.format,
    endpoint: state.endpoint,
    model: state.model,
    request: {
      systemPrompt: state.systemPrompt,
      userMessage: state.userMessage,
      temperature: state.temperature,
      maxTokens: state.maxTokens,
      topP: state.topP,
    },
    response: {
      content: state.responseData.content.slice(0, 200),
      model: state.responseData.model,
      usageIn: state.responseData.usageIn,
      usageOut: state.responseData.usageOut,
      latency: state.responseData.latency,
    },
    responseFull: state.responseData,
  });

  if (history.length > 50) history.pop();
  saveHistory(history);
}

/**
 * Restore a history entry by ID
 * @param {string} id - history entry ID
 */
export function restoreHistory(id) {
  const history = loadHistory();
  const entry = history.find((e) => e.id === id);
  if (!entry) return;

  state.format = entry.format;
  state.endpoint = entry.endpoint;
  state.model = entry.model;
  state.systemPrompt = entry.request.systemPrompt || '';
  state.userMessage = entry.request.userMessage || '';
  state.temperature = entry.request.temperature ?? 0.7;
  state.maxTokens = entry.request.maxTokens ?? 1024;
  state.topP = entry.request.topP ?? 1.0;

  if (entry.responseFull) {
    state.responseData = entry.responseFull;
  } else {
    state.responseData = { error: true, content: '(stored response unavailable)', raw: null };
  }

  pushStateToForm();
  updateFormatUI();
  renderResponse();
  persistState();
}

/**
 * Delete a single history entry
 * @param {string} id - history entry ID
 */
export function deleteHistory(id) {
  let history = loadHistory();
  history = history.filter((e) => e.id !== id);
  saveHistory(history);
  renderHistory();
}

/**
 * Clear all history
 */
export function clearHistory() {
  saveHistory([]);
  renderHistory();
  toast('History cleared', document.getElementById('toast-container'));
}
