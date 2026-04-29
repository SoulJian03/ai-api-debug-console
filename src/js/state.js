/**
 * Reactive application state
 */
export const state = {
  format: 'openai',
  endpoint: '',
  apiKey: '',
  model: '',
  systemPrompt: '',
  userMessage: '',
  temperature: 0.7,
  maxTokens: 1024,
  topP: 1.0,
  stopSequences: '',

  isSending: false,
  responseData: null,
};
