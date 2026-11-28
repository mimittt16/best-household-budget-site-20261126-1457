// Household Ledger: hash router plus the wiring that makes the pages work.
// Routes: #/ dashboard, #/planner, #/tracker, #/goals, #/guides, #/guides/<slug>.
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { CATEGORIES, addExpense, contribute, donut, removeExpense, state } from './shared.js';
import { dashboard, goals, guides, missing, planner, tracker } from './views.js';

const app = document.getElementById('app');
let lastRoute = null;

function drawDonut() {
  const canvas = document.getElementById('donut');
  if (!canvas) return;
  const actual = {};
  for (const c of CATEGORIES) actual[c.id] = 0;
  for (const e of state.expenses) actual[e.cat] += e.amount;
  const slices = CATEGORIES.map((c) => ({ label: c.label, value: actual[c.id] }))
    .filter((s) => s.value > 0)
    .sort((a, b) => b.value - a.value);
  donut(canvas, slices);
}

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const [, page, arg] = hash.match(/^#\/([^/?]*)\/?([^/?]*)/) || [];
  let html;
  let title = 'Household Ledger';
  if (!page) {
    html = dashboard();
    title = 'Household Ledger — November budget';
  } else if (page === 'planner') {
    html = planner();
    title = 'Budget planner | Household Ledger';
  } else if (page === 'tracker') {
    html = tracker(window.__trackerFilter || '');
    title = 'Expense tracker | Household Ledger';
  } else if (page === 'goals') {
    html = goals();
    title = 'Savings goals | Household Ledger';
  } else if (page === 'guides') {
    html = guides(arg ? decodeURIComponent(arg) : null);
    title = 'Budgeting guides | Household Ledger';
  } else {
    html = missing();
    title = 'Not found | Household Ledger';
  }
  document.title = title;
  app.innerHTML = html;
  for (const a of document.querySelectorAll('[data-nav]')) {
    a.classList.toggle('active', a.dataset.nav === (page || 'dashboard'));
  }
  drawDonut();
  const filter = document.getElementById('expense-filter');
  if (filter) {
    filter.addEventListener('input', () => {
      window.__trackerFilter = filter.value;
      const pos = filter.selectionStart;
      render();
      const again = document.getElementById('expense-filter');
      if (again) {
        again.focus();
        again.setSelectionRange(pos, pos);
      }
    });
  }
  // Only jump to the top when the route itself changed; re-renders from
  // typing, adding, or contributing keep the visitor where they were.
  if (hash !== lastRoute) {
    window.scrollTo(0, 0);
    lastRoute = hash;
  }
  window.__shotReady = true;
}

// Planner amounts edit live: typing a new amount recalculates the page.
// An empty field is left alone while the user clears it to retype; leaving
// it blank restores the stored value instead of snapping to zero.
app.addEventListener('input', (event) => {
  const input = event.target.closest('input[data-plan]');
  if (!input) return;
  if (input.value === '') return;
  const value = Number(input.value);
  if (Number.isFinite(value) && value >= 0) {
    state.plan[input.dataset.plan] = value;
    render();
    // Number inputs do not support setSelectionRange; focus is enough.
    const again = document.querySelector(`input[data-plan="${input.dataset.plan}"]`);
    if (again) again.focus();
  }
});

app.addEventListener('change', (event) => {
  const input = event.target.closest('input[data-plan]');
  if (!input) return;
  const value = Number(input.value);
  if (input.value === '' || !Number.isFinite(value) || value < 0) render();
});

app.addEventListener('click', (event) => {
  const remove = event.target.closest('button[data-remove]');
  if (remove) {
    removeExpense(remove.dataset.remove);
    render();
    return;
  }
  const reset = event.target.closest('button[data-action="reset-plan"]');
  if (reset) {
    for (const c of CATEGORIES) state.plan[c.id] = c.planned;
    render();
  }
});

app.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.target;
  const note = document.getElementById('form-note');
  if (form.id === 'add-expense') {
    const data = new FormData(form);
    const desc = String(data.get('desc') || '').trim();
    const amount = Number(data.get('amount'));
    const cat = String(data.get('cat'));
    const date = String(data.get('date'));
    if (!desc || !Number.isFinite(amount) || amount <= 0 || !CATEGORIES.some((c) => c.id === cat)) {
      if (note) note.textContent = 'Please give a description and an amount over $0.';
      return;
    }
    addExpense(desc, Math.round(amount * 100) / 100, cat, date || '2026-11-25');
    render();
    const again = document.getElementById('form-note');
    const label = CATEGORIES.find((c) => c.id === cat)?.label ?? cat;
    if (again) again.textContent = `Added “${desc}” — $${amount.toFixed(2)} to ${label}.`;
    return;
  }
  const goalForm = form.closest('form[data-goal]');
  if (goalForm) {
    const amount = Number(new FormData(goalForm).get('amount'));
    if (!Number.isFinite(amount) || amount <= 0) return;
    contribute(goalForm.dataset.goal, amount);
    render();
  }
});

window.addEventListener('hashchange', render);
render();
