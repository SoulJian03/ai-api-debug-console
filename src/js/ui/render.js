/**
 * UI rendering functions
 */
import { state } from '../state.js';
import { MODEL_SUGGESTIONS, API_KEY_PLACEHOLDERS, DEFAULT_ENDPOINTS } from '../constants.js';
import { loadHistory } from '../persistence.js';
import { escHtml, timeAgo } from '../helpers.js';
import dom from '../dom.js';

/**
 * Update all format-dependent UI elements
 */
export function updateFormatUI() {
  // Toggle buttons
  dom.formatBtns().forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.format === state.format);
  });

  // App data attr (CSS accent switching)
  dom.app.dataset.format = state.format;

  // Key placeholder
  dom.apiKey.placeholder = API_KEY_PLACEHOLDERS[state.format] || 'sk-...';

  // Endpoint placeholder
  dom.endpoint.placeholder = DEFAULT_ENDPOINTS[state.format] || '';

  // Model suggestions
  dom.modelList.innerHTML = MODEL_SUGGESTIONS[state.format]
    .map((m) => `<option value="${m}">`)
    .join('');

  // Brand icon
  dom.brandIcon.textContent = state.format === 'openai' ? 'O' : 'A';
}

/**
 * Push current state values into form inputs
 */
export function pushStateToForm() {
  dom.endpoint.value = state.endpoint;
  dom.apiKey.value = state.apiKey;
  dom.model.value = state.model;
  dom.systemPrompt.value = state.systemPrompt;
  dom.userMessage.value = state.userMessage;
  dom.temperature.value = state.temperature;
  dom.tempVal.textContent = (+state.temperature).toFixed(2);
  dom.maxTokens.value = state.maxTokens;
  dom.topP.value = state.topP;
  dom.topPVal.textContent = (+state.topP).toFixed(2);
  dom.stopSequences.value = state.stopSequences;
}

/**
 * Render sending state UI
 */
export function renderSendingUI() {
  dom.sendBtn.disabled = state.isSending;
  dom.sendBtn.textContent = state.isSending ? 'Sending…' : 'Send';
  dom.indicator.classList.toggle('active', state.isSending);
}

/**
 * Render the response area
 */
export function renderResponse() {
  const data = state.responseData;

  if (!data) {
    dom.responseContent.textContent = 'Send a request to see the response here.';
    dom.responseContent.className = 'response-content placeholder';
    dom.responseMeta.className = 'response-meta';
    dom.responseMeta.innerHTML = '';
    dom.responseJSON.textContent = 'No response yet.';
    dom.responsePane.classList.remove('has-response', 'has-error');
    return;
  }

  dom.responsePane.classList.remove('has-response', 'has-error');

  if (data.error) {
    dom.responsePane.classList.add('has-error');
    dom.responseContent.textContent = data.content;
    dom.responseContent.className = 'response-content error-text';
    dom.responseMeta.className = 'response-meta';
    dom.responseMeta.innerHTML = '';
    dom.responseJSON.textContent = data.raw
      ? JSON.stringify(data.raw, null, 2)
      : 'No response data.';
  } else {
    dom.responsePane.classList.add('has-response');
    dom.responseContent.textContent = data.content;
    dom.responseContent.className = 'response-content';
    dom.responseMeta.className = 'response-meta visible';
    dom.responseMeta.innerHTML = `
      <span class="meta-item"><span class="label">Tokens: </span>${data.usageIn}<span class="accent"> in</span> / ${data.usageOut}<span class="accent"> out</span></span>
      <span class="meta-item"><span class="label">Model: </span>${data.model}</span>
      <span class="meta-item"><span class="label">Latency: </span>${(data.latency / 1000).toFixed(2)}s</span>
      ${data.finish ? `<span class="meta-item"><span class="label">Finish: </span>${data.finish}</span>` : ''}
    `;
    dom.responseJSON.textContent = JSON.stringify(data.raw, null, 2);
  }

  // Reset to formatted tab
  switchTab('formatted');
}

/**
 * Render the history panel
 */
export function renderHistory() {
  const history = loadHistory();
  dom.historyCount.textContent = history.length;

  if (!history.length) {
    dom.historyStrip.innerHTML = '<span class="history-empty">No requests yet.</span>';
    return;
  }

  dom.historyStrip.innerHTML = history
    .map((e) => {
      const fmtClass = e.format === 'openai' ? 'openai' : 'anthropic';
      const modelShort =
        (e.model || '?').length > 18 ? e.model.slice(0, 16) + '…' : e.model || '?';
      return `<div class="history-card" data-id="${e.id}">
      <button class="h-delete" data-id="${e.id}" title="Delete">&times;</button>
      <div class="h-top">
        <span class="h-format ${fmtClass}">${e.format}</span>
        <span class="h-model">${escHtml(modelShort)}</span>
      </div>
      <div class="h-preview">${escHtml(e.request?.userMessage?.slice(0, 50) || '')}</div>
      <div class="h-meta">
        <span>${e.response?.usageIn ?? '?'}/${e.response?.usageOut ?? '?'}</span>
        <span>${e.response?.latency ? (e.response.latency / 1000).toFixed(1) + 's' : '?'}</span>
        <span>${timeAgo(e.ts)}</span>
      </div>
    </div>`;
    })
    .join('');
}

/**
 * Switch response view tab
 * @param {'formatted'|'raw'} view
 */
export function switchTab(view) {
  dom.respTabs().forEach((t) => t.classList.toggle('active', t.dataset.view === view));
  document.getElementById('response-formatted').classList.toggle('active', view === 'formatted');
  document.getElementById('response-raw').classList.toggle('active', view === 'raw');
}
