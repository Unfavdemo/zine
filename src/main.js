import './styles/main.css';
import { initNav } from './js/nav.js';
import { initAccordions } from './js/accordion.js';
import { initChecklist } from './js/checklist.js';
import { initQuiz } from './js/quiz.js';

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initAccordions();
  initChecklist();
  initQuiz();
});
