/**
 * Application entry point
 */
import './css/tokens.css';
import './css/reset.css';
import './css/layout.css';
import './css/config-bar.css';
import './css/request-pane.css';
import './css/response-pane.css';
import './css/history.css';
import './css/toast.css';
import './css/responsive.css';

import { loadState } from './js/persistence.js';
import { initEvents } from './js/events.js';
import { updateFormatUI, pushStateToForm, renderResponse, renderHistory } from './js/ui/render.js';

function boot() {
  loadState();
  initEvents();
  updateFormatUI();
  pushStateToForm();
  renderResponse();
  renderHistory();
}

document.addEventListener('DOMContentLoaded', boot);
