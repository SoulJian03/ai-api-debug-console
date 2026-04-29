/**
 * Build API request payload for different formats
 */
import { state } from '../state.js';

/**
 * Build request config (url, headers, body) for the current format
 * @returns {{ url: string, headers: Object, body: Object }}
 */
export function buildRequest() {
  const base = {
    model: state.model,
    temperature: state.temperature,
    max_tokens: state.maxTokens,
    top_p: state.topP,
  };

  if (state.format === 'openai') {
    const messages = [];
    if (state.systemPrompt) messages.push({ role: 'system', content: state.systemPrompt });
    messages.push({ role: 'user', content: state.userMessage });
    return {
      url: state.endpoint,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${state.apiKey}`,
      },
      body: { ...base, messages },
    };
  }

  // Anthropic format
  const body = {
    ...base,
    messages: [{ role: 'user', content: state.userMessage }],
  };
  if (state.systemPrompt) body.system = state.systemPrompt;
  if (state.stopSequences) body.stop_sequences = parseStopSeq(state.stopSequences);

  return {
    url: state.endpoint,
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': state.apiKey,
      'anthropic-version': '2023-06-01',
    },
    body,
  };
}

/**
 * Parse comma-separated stop sequences
 * @param {string} s - comma-separated string
 * @returns {string[]}
 */
function parseStopSeq(s) {
  return s
    .split(',')
    .map((x) => x.trim())
    .filter(Boolean);
}
