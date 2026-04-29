/**
 * Parse API response for different formats
 */

/**
 * Parse raw API response into a unified structure
 * @param {string} format - 'openai' or 'anthropic'
 * @param {Object} raw - raw JSON response
 * @param {number} latency - request latency in ms
 * @returns {Object} parsed response
 */
export function parseResponse(format, raw, latency) {
  if (format === 'openai') {
    const choice = raw.choices?.[0];
    return {
      content: choice?.message?.content || '',
      model: raw.model || '?',
      usageIn: raw.usage?.prompt_tokens ?? 0,
      usageOut: raw.usage?.completion_tokens ?? 0,
      usageTotal: raw.usage?.total_tokens ?? 0,
      finish: choice?.finish_reason || '',
      latency,
      error: false,
      raw,
    };
  }

  // Anthropic
  const textBlock = raw.content?.find((c) => c.type === 'text');
  return {
    content: textBlock?.text || '',
    model: raw.model || '?',
    usageIn: raw.usage?.input_tokens ?? 0,
    usageOut: raw.usage?.output_tokens ?? 0,
    usageTotal: (raw.usage?.input_tokens ?? 0) + (raw.usage?.output_tokens ?? 0),
    finish: raw.stop_reason || '',
    latency,
    error: false,
    raw,
  };
}
