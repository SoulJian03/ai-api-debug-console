/**
 * Application constants
 */

export const STORAGE_KEYS = {
  PREFIX: 'aiDebug.',
  get KEY() {
    return this.PREFIX + 'state';
  },
  get HISTORY() {
    return this.PREFIX + 'history';
  },
};

export const MODEL_SUGGESTIONS = {
  openai: [
    'gpt-4o',
    'gpt-4o-mini',
    'gpt-4-turbo',
    'gpt-4',
    'gpt-3.5-turbo',
    'o3-mini',
    'o4-mini',
  ],
  anthropic: [
    'claude-sonnet-4-20250514',
    'claude-sonnet-4',
    'claude-opus-4-20250514',
    'claude-opus-4',
    'claude-3-5-sonnet-20241022',
    'claude-3-5-haiku-20241022',
    'claude-3-haiku',
  ],
};

export const DEFAULT_ENDPOINTS = {
  openai: 'https://api.openai.com/v1/chat/completions',
  anthropic: 'https://api.anthropic.com/v1/messages',
};

export const API_KEY_PLACEHOLDERS = {
  openai: 'sk-...',
  anthropic: 'sk-ant-...',
};
