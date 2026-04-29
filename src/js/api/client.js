/**
 * API client — send request and handle response
 */
import { state } from '../state.js';
import { buildRequest } from './request-builder.js';
import { parseResponse } from './response-parser.js';
import { addHistoryEntry } from '../history.js';
import { renderSendingUI, renderResponse, renderHistory } from '../ui/render.js';

let abortController = null;

/**
 * Send the API request
 */
export async function sendRequest() {
  // Validate
  const missing = [];
  if (!state.endpoint) missing.push('endpoint URL');
  if (!state.apiKey) missing.push('API key');
  if (!state.model) missing.push('model');
  if (!state.userMessage.trim()) missing.push('message');

  if (missing.length) {
    state.responseData = {
      error: true,
      content: 'Missing required fields: ' + missing.join(', '),
      raw: null,
    };
    renderResponse();
    return;
  }

  // Abort any previous in-flight request
  if (abortController) abortController.abort();

  abortController = new AbortController();
  state.isSending = true;
  state.responseData = null;
  renderSendingUI();

  const start = performance.now();
  try {
    const req = buildRequest();
    const headers = { ...req.headers };
    const resp = await fetch(req.url, {
      method: 'POST',
      headers,
      body: JSON.stringify(req.body),
      signal: abortController.signal,
    });
    const elapsed = performance.now() - start;
    const raw = await resp.json();

    if (!resp.ok) {
      const msg =
        raw.error?.message || raw.error?.type || `HTTP ${resp.status} ${resp.statusText}`;
      state.responseData = { error: true, content: msg, raw, latency: elapsed };
    } else {
      state.responseData = parseResponse(state.format, raw, elapsed);
      addHistoryEntry();
    }
  } catch (err) {
    const elapsed = performance.now() - start;
    if (err.name === 'AbortError') {
      state.isSending = false;
      renderSendingUI();
      return;
    }

    let msg = err.message;
    if (err.name === 'TypeError' && msg.includes('fetch')) {
      msg =
        'CORS or network error: Your endpoint blocked the request.\n\n' +
        "The browser cannot call APIs that don't allow CORS.\n" +
        'Solutions:\n' +
        '  1. If your endpoint supports it, enable CORS headers\n' +
        '  2. Install a CORS-unblock browser extension\n' +
        '  3. Run the endpoint on the same origin (localhost)\n' +
        '  4. Use a CORS proxy\n\n' +
        'Detail: ' +
        err.message;
    }
    state.responseData = { error: true, content: msg, raw: null, latency: elapsed };
  }

  state.isSending = false;
  abortController = null;
  renderSendingUI();
  renderResponse();
  renderHistory();
}
