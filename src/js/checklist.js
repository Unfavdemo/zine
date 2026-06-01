/**
 * Know Your Rights checklist with progress bar and localStorage persistence.
 */

const STORAGE_KEY = 'zine-rights-checklist';

const CHECKLIST_ITEMS = [
  { id: 'c1', text: 'FMLA can apply at employers with 50+ workers (federal law).' },
  { id: 'c2', text: 'Eligible workers may get up to 12 weeks of unpaid, job-protected leave per year.' },
  { id: 'c3', text: 'In PA, employers cannot punish me for jury duty or crime-victim court appearances.' },
  { id: 'c4', text: 'I should keep summonses, subpoenas, and court notices as documentation.' },
  { id: 'c5', text: 'The NLRA protects concerted activity—not just official union members.' },
  { id: 'c6', text: 'Coworkers talking together about pay or working conditions can be protected.' },
  { id: 'c7', text: 'A solo gripe may not be protected the same way as group action.' },
  { id: 'c8', text: 'Whistleblower laws protect reporting to government agencies, not only my boss.' },
  { id: 'c9', text: 'I can report safety violations, fraud, or illegal practices without retaliation.' },
  { id: 'c10', text: 'I should document dates, witnesses, and any retaliation after I report.' },
];

export function initChecklist() {
  const container = document.getElementById('checklist-items');
  const progressBar = document.getElementById('checklist-progress');
  const progressText = document.getElementById('checklist-progress-text');
  const completeMsg = document.getElementById('checklist-complete');

  if (!container) return;

  const saved = loadState();

  CHECKLIST_ITEMS.forEach((item) => {
    const label = document.createElement('label');
    label.className =
      'group flex cursor-pointer items-start gap-4 border-4 border-black bg-white p-4 shadow-zine transition-all duration-150 hover:bg-black hover:text-accent-yellow';
    label.htmlFor = item.id;

    const input = document.createElement('input');
    input.type = 'checkbox';
    input.id = item.id;
    input.name = 'checklist';
    input.className = 'zine-checkbox mt-0.5';
    input.checked = Boolean(saved[item.id]);

    const span = document.createElement('span');
    span.className = 'text-base leading-snug';
    span.textContent = item.text;

    input.addEventListener('change', () => {
      saved[item.id] = input.checked;
      saveState(saved);
      updateProgress();
    });

    label.append(input, span);
    container.appendChild(label);
  });

  function updateProgress() {
    const boxes = container.querySelectorAll('input[type="checkbox"]');
    const total = boxes.length;
    const checked = [...boxes].filter((b) => b.checked).length;
    const pct = total ? Math.round((checked / total) * 100) : 0;

    if (progressBar) {
      progressBar.style.width = `${pct}%`;
      progressBar.setAttribute('aria-valuenow', String(pct));
    }
    if (progressText) {
      progressText.textContent = `${checked} / ${total} rights locked in (${pct}%)`;
    }
    if (completeMsg) {
      completeMsg.hidden = checked < total;
    }
  }

  updateProgress();
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* storage full or disabled */
  }
}
