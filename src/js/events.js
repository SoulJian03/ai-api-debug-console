/**
 * Event binding — wire up all UI interactions
 */
import { state } from './state.js';
import { persistState } from './persistence.js';
import { MODEL_SUGGESTIONS } from './constants.js';
import { sendRequest } from './api/client.js';
import { restoreHistory, deleteHistory, clearHistory } from './history.js';
import {
  updateFormatUI,
  pushStateToForm,
  renderResponse,
  switchTab,
} from './ui/render.js';
import { toast, validateField } from './helpers.js';
import dom from './dom.js';

/**
 * Initialize all event listeners
 */
export function initEvents() {
  // ── Format toggle ──
  dom.formatBtns().forEach((btn) => {
    btn.addEventListener('click', () => {
      if (state.isSending) return;
      state.format = btn.dataset.format;
      updateFormatUI();
      persistState();
      if (!MODEL_SUGGESTIONS[state.format].includes(state.model)) {
        state.model = MODEL_SUGGESTIONS[state.format][0] || '';
        dom.model.value = state.model;
      }
    });
  });

  // ── Config bar inputs → state ──
  dom.endpoint.addEventListener('change', () => {
    state.endpoint = dom.endpoint.value.trim();
    persistState();
  });

  dom.apiKey.addEventListener('input', () => {
    state.apiKey = dom.apiKey.value;
    persistState();
  });

  dom.keyToggle.addEventListener('click', () => {
    const isHidden = dom.apiKey.type === 'password';
    dom.apiKey.type = isHidden ? 'text' : 'password';
    dom.keyToggle.textContent = isHidden ? 'Hide' : 'Show';
  });

  // ── Request inputs → state ──
  dom.model.addEventListener('change', () => {
    state.model = dom.model.value.trim();
    persistState();
  });

  dom.systemPrompt.addEventListener('input', () => {
    state.systemPrompt = dom.systemPrompt.value;
  });

  dom.userMessage.addEventListener('input', () => {
    state.userMessage = dom.userMessage.value;
  });

  dom.temperature.addEventListener('input', () => {
    state.temperature = +dom.temperature.value;
    dom.tempVal.textContent = state.temperature.toFixed(2);
    persistState();
  });

  dom.maxTokens.addEventListener('change', () => {
    state.maxTokens = parseInt(dom.maxTokens.value, 10) || 1024;
    dom.maxTokens.value = state.maxTokens;
    persistState();
  });

  dom.topP.addEventListener('input', () => {
    state.topP = +dom.topP.value;
    dom.topPVal.textContent = state.topP.toFixed(2);
    persistState();
  });

  dom.stopSequences.addEventListener('change', () => {
    state.stopSequences = dom.stopSequences.value;
    persistState();
  });

  // ── Send ──
  dom.sendBtn.addEventListener('click', sendRequest);

  // Keyboard shortcut: Cmd+Enter / Ctrl+Enter to send
  dom.userMessage.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      sendRequest();
    }
  });

  // ── Clear ──
  dom.clearBtn.addEventListener('click', () => {
    state.systemPrompt = '';
    state.userMessage = '';
    state.responseData = null;
    dom.systemPrompt.value = '';
    dom.userMessage.value = '';
    renderResponse();
  });

  // ── Response tabs ──
  dom.respTabs().forEach((tab) => {
    tab.addEventListener('click', () => switchTab(tab.dataset.view));
  });

  // ── Copy JSON ──
  dom.copyBtn.addEventListener('click', async () => {
    const text = dom.responseJSON.textContent;
    try {
      await navigator.clipboard.writeText(text);
      dom.copyBtn.textContent = 'Copied!';
      dom.copyBtn.classList.add('copied');
      setTimeout(() => {
        dom.copyBtn.textContent = 'Copy JSON';
        dom.copyBtn.classList.remove('copied');
      }, 1500);
    } catch {
      toast('Failed to copy', dom.toastContainer);
    }
  });

  // ── History: click to restore, delete ──
  dom.historyStrip.addEventListener('click', (e) => {
    const card = e.target.closest('.history-card');
    const delBtn = e.target.closest('.h-delete');
    if (delBtn) {
      deleteHistory(delBtn.dataset.id);
      return;
    }
    if (card) restoreHistory(card.dataset.id);
  });

  // ── History toggle expand ──
  dom.historyToggle.addEventListener('click', () => {
    const expanded = dom.historyPanel.classList.toggle('expanded');
    dom.historyToggle.textContent = expanded ? 'Hide' : 'Show';
  });

  // Click header to toggle too
  document.querySelector('.history-header')?.addEventListener('click', (e) => {
    if (e.target.closest('button')) return;
    dom.historyPanel.classList.toggle('expanded');
    dom.historyToggle.textContent = dom.historyPanel.classList.contains('expanded')
      ? 'Hide'
      : 'Show';
  });

  // ── History clear ──
  dom.historyClear.addEventListener('click', clearHistory);

  // ── Validate URL input ──
  validateField(dom.endpoint);
}
