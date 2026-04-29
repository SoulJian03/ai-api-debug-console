/**
 * DOM reference cache
 */

const $ = (id) => document.getElementById(id);

const dom = {
  app: $('app'),
  formatBtns: () => document.querySelectorAll('.format-toggle .tab-btn'),
  endpoint: $('endpoint-url'),
  apiKey: $('api-key-input'),
  keyToggle: $('toggle-key'),
  model: $('model-input'),
  modelList: $('model-suggestions'),
  systemPrompt: $('system-prompt'),
  userMessage: $('user-message'),
  temperature: $('temperature-slider'),
  tempVal: $('temperature-value'),
  maxTokens: $('max-tokens-input'),
  topP: $('top-p-slider'),
  topPVal: $('top-p-value'),
  stopSequences: $('stop-sequences-input'),
  sendBtn: $('send-btn'),
  clearBtn: $('clear-btn'),
  indicator: $('sending-indicator'),
  responsePane: $('response-pane'),
  responseContent: $('response-content'),
  responseMeta: $('response-meta'),
  responseJSON: $('response-json'),
  copyBtn: $('copy-btn'),
  respTabs: () => document.querySelectorAll('.resp-tab'),
  historyStrip: $('history-strip'),
  historyCount: $('history-count'),
  historyToggle: $('history-toggle'),
  historyClear: $('history-clear'),
  historyPanel: $('history-panel'),
  toastContainer: $('toast-container'),
  brandIcon: $('brand-icon'),
};

export default dom;
