/**
 * Mini "Know Your Rights" quiz: submit-at-end scoring with explanations.
 */

const QUIZ_STORAGE_KEY = 'zine-rights-quiz-score';

const QUESTIONS = [
  {
    id: 'q1',
    text: 'Your employer has 75 employees. You need leave to care for a seriously ill parent. Which law is most relevant?',
    options: [
      { value: 'a', label: 'FMLA — federal family/medical leave' },
      { value: 'b', label: 'NLRA — watercooler talk only' },
      { value: 'c', label: 'PA jury duty law' },
    ],
    correct: 'a',
    explain:
      'FMLA covers eligible employees at employers with 50+ workers for caring for an immediate family member with a serious health condition (up to 12 weeks unpaid, job-protected). See the FMLA section.',
    section: 'fmla',
  },
  {
    id: 'q2',
    text: 'You receive a jury summons and miss a shift. Your boss threatens to fire you. In Pennsylvania, this is:',
    options: [
      { value: 'a', label: 'Legal — work comes first' },
      { value: 'b', label: 'Illegal — civic duty protections apply' },
      { value: 'c', label: 'Only protected if you are unionized' },
    ],
    correct: 'b',
    explain:
      'PA law protects workers from being fired, disciplined, or threatened for jury duty, and crime victims responding to subpoenas or attending court. See Civic Duty.',
    section: 'civic',
  },
  {
    id: 'q3',
    text: 'Three coworkers compare notes on unsafe conditions and plan to raise it together. This is likely:',
    options: [
      { value: 'a', label: 'Protected concerted activity under the NLRA' },
      { value: 'b', label: 'Unprotected because there is no union' },
      { value: 'c', label: 'Only protected if they stay silent' },
    ],
    correct: 'a',
    explain:
      'The NLRA protects concerted activity for all covered employees—not just union members. Group action about working conditions is key. See NLRA.',
    section: 'nlra',
  },
  {
    id: 'q4',
    text: 'One employee alone mutters "this place is awful" with no intent to act with others. That alone is:',
    options: [
      { value: 'a', label: 'Always protected concerted activity' },
      { value: 'b', label: 'May not qualify—the NLRA focuses on group/concerted action' },
      { value: 'c', label: 'Protected only on weekends' },
    ],
    correct: 'b',
    explain:
      'A lone gripe without concerted purpose may not be protected the same way as coworkers acting together. See NLRA Quick Facts.',
    section: 'nlra',
  },
  {
    id: 'q5',
    text: 'You report a safety violation to OSHA, not your manager. Your employer demotes you. This may be:',
    options: [
      { value: 'a', label: 'Illegal whistleblower retaliation' },
      { value: 'b', label: 'Fine because you skipped the chain of command' },
      { value: 'c', label: 'Only illegal if you report to your boss first' },
    ],
    correct: 'a',
    explain:
      'Federal and state whistleblower laws protect reporting to government agencies. You do not have to report only to your employer. See Whistleblower.',
    section: 'whistleblower',
  },
  {
    id: 'q6',
    text: 'FMLA leave is always:',
    options: [
      { value: 'a', label: 'Paid full salary by federal law' },
      { value: 'b', label: 'Unpaid but job-protected for eligible workers' },
      { value: 'c', label: 'Optional—employers can ignore it' },
    ],
    correct: 'b',
    explain:
      'FMLA provides unpaid, job-protected leave (employers may require use of paid leave). Eligibility rules apply. See FMLA Quick Facts.',
    section: 'fmla',
  },
];

export function initQuiz() {
  const form = document.getElementById('quiz-form');
  const results = document.getElementById('quiz-results');
  const resetBtn = document.getElementById('quiz-reset');
  const lastScoreEl = document.getElementById('quiz-last-score');

  if (!form) return;

  const container = document.getElementById('quiz-questions');
  if (!container) return;

  QUESTIONS.forEach((q, i) => {
    const fieldset = document.createElement('fieldset');
    fieldset.className = 'zine-card zine-rotate-alt p-6 mb-6';
    fieldset.id = `quiz-${q.id}`;

    const legend = document.createElement('legend');
    legend.className = 'font-display text-lg uppercase mb-4 w-full';
    legend.textContent = `${i + 1}. ${q.text}`;

    const optionsWrap = document.createElement('div');
    optionsWrap.className = 'space-y-3';

    q.options.forEach((opt) => {
      const label = document.createElement('label');
      label.className =
        'flex cursor-pointer items-start gap-3 border-2 border-black p-3 transition-colors hover:bg-black hover:text-white has-[:checked]:bg-black has-[:checked]:text-accent-yellow';

      const input = document.createElement('input');
      input.type = 'radio';
      input.name = q.id;
      input.value = opt.value;
      input.required = true;
      input.className = 'mt-1 h-4 w-4 accent-accent-yellow';

      const span = document.createElement('span');
      span.textContent = opt.label;

      label.append(input, span);
      optionsWrap.appendChild(label);
    });

    fieldset.append(legend, optionsWrap);
    container.appendChild(fieldset);
  });

  showLastScore(lastScoreEl);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    let score = 0;
    const breakdown = [];

    QUESTIONS.forEach((q) => {
      const answer = formData.get(q.id);
      const correct = answer === q.correct;
      if (correct) score += 1;
      breakdown.push({ question: q, answer, correct });
    });

    renderResults(results, score, breakdown);
    if (results) results.hidden = false;

    try {
      localStorage.setItem(
        QUIZ_STORAGE_KEY,
        JSON.stringify({ score, total: QUESTIONS.length, date: new Date().toISOString() })
      );
    } catch {
      /* ignore */
    }

    showLastScore(lastScoreEl);
    results?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  resetBtn?.addEventListener('click', () => {
    form.reset();
    if (results) {
      results.hidden = true;
      results.innerHTML = '';
    }
  });
}

function showLastScore(el) {
  if (!el) return;
  try {
    const raw = localStorage.getItem(QUIZ_STORAGE_KEY);
    if (!raw) {
      el.textContent = '';
      return;
    }
    const { score, total, date } = JSON.parse(raw);
    const d = new Date(date).toLocaleDateString();
    el.textContent = `Last run: ${score}/${total} on ${d}`;
  } catch {
    el.textContent = '';
  }
}

function renderResults(container, score, breakdown) {
  if (!container) return;

  const total = QUESTIONS.length;
  const pct = Math.round((score / total) * 100);

  let html = `
    <div class="border-4 border-black bg-accent-yellow p-6 shadow-zine mb-6">
      <h3 class="font-display text-2xl uppercase">Your score: ${score} / ${total} (${pct}%)</h3>
      <p class="mt-2 font-scribble text-xl">${pct >= 80 ? 'Solid. Spread the word.' : pct >= 50 ? 'Not bad—re-read the zine.' : 'Hit the sections again. Knowledge is armor.'}</p>
    </div>
    <ul class="space-y-4">
  `;

  breakdown.forEach(({ question, answer, correct }, i) => {
    const chosen = question.options.find((o) => o.value === answer);
    const right = question.options.find((o) => o.value === question.correct);
    html += `
      <li class="border-4 border-black bg-white p-4 ${correct ? 'border-l-8 border-l-accent-lime' : 'border-l-8 border-l-accent-red'}">
        <p class="font-display text-sm uppercase">Q${i + 1} ${correct ? '✓ Correct' : '✗ Review'}</p>
        <p class="mt-2 text-sm"><strong>You picked:</strong> ${chosen?.label ?? '—'}</p>
        ${!correct ? `<p class="text-sm"><strong>Answer:</strong> ${right?.label ?? '—'}</p>` : ''}
        <p class="mt-2 text-base">${question.explain}</p>
        <a href="#${question.section}" class="zine-label mt-2 inline-block underline">→ Jump to section</a>
      </li>
    `;
  });

  html += '</ul>';
  container.innerHTML = html;
  container.hidden = false;
}
