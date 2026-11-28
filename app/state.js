// In-memory state for the budget site. Everything the visitor changes lives
// here for the session: planner amounts, tracker entries, goal contributions.
// There is no backend and nothing is stored in the browser — close the page
// and the example household resets to its November numbers.

import { CATEGORIES, GOALS, NOVEMBER_EXPENSES } from './data.js';

export const money = (n) =>
  '$' + Math.round(n).toLocaleString('en-US');

export const pct = (n) => `${(n * 100).toFixed(1)}%`;

const clone = (v) => JSON.parse(JSON.stringify(v));

export const state = {
  // Planner amounts start at the BLS-based plan and are editable.
  plan: Object.fromEntries(CATEGORIES.map((c) => [c.id, c.planned])),
  // Tracker entries start as the real November list; the visitor adds/removes.
  expenses: clone(NOVEMBER_EXPENSES),
  // Goal balances start at the family's saved amounts.
  goals: Object.fromEntries(GOALS.map((g) => [g.id, g.saved])),
  nextExpenseId: 100,
};

export const planTotal = () =>
  CATEGORIES.reduce((s, c) => s + state.plan[c.id], 0);

export const actualByCategory = () => {
  const out = Object.fromEntries(CATEGORIES.map((c) => [c.id, 0]));
  for (const e of state.expenses) out[e.cat] += e.amount;
  return out;
};

export const actualTotal = () =>
  state.expenses.reduce((s, e) => s + e.amount, 0);

export const kindTotals = (amounts) => {
  const out = { need: 0, want: 0 };
  for (const c of CATEGORIES) out[c.kind] += amounts[c.id] || 0;
  return out;
};

export const addExpense = (desc, amount, cat, date) => {
  const entry = {
    id: `u${state.nextExpenseId++}`,
    date,
    desc,
    amount,
    cat,
  };
  state.expenses.push(entry);
  return entry;
};

export const removeExpense = (id) => {
  const i = state.expenses.findIndex((e) => e.id === id);
  if (i >= 0) state.expenses.splice(i, 1);
  return i >= 0;
};

export const contribute = (goalId, amount) => {
  state.goals[goalId] = Math.max(0, state.goals[goalId] + amount);
};
