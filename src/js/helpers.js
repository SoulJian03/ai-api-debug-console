/**
 * Utility / helper functions
 */

/**
 * HTML-escape a string for safe DOM insertion
 * @param {string} s - raw string
 * @returns {string} escaped string
 */
export function escHtml(s) {
  const d = document.createElement('div');
  d.textContent = s;
  return d.innerHTML;
}

/**
 * Format an ISO date string as a relative time label
 * @param {string} iso - ISO 8601 date string
 * @returns {string} relative time label
 */
export function timeAgo(iso) {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'now';
  if (mins < 60) return mins + 'm';
  const h = Math.floor(mins / 60);
  if (h < 24) return h + 'h';
  return new Date(iso).toLocaleDateString();
}

/**
 * Show a toast notification
 * @param {string} msg - message to display
 * @param {HTMLElement} container - toast container element
 */
export function toast(msg, container) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 2500);
}

/**
 * Attach validation UI to a form field
 * @param {HTMLElement} el - input element
 */
export function validateField(el) {
  el.addEventListener('invalid', () => el.classList.add('field-error'));
  el.addEventListener('input', () => el.classList.remove('field-error'));
}
