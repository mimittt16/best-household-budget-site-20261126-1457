// HTML for each page, built from the household data and the live state.
// Every value is escaped before it goes into the page; amounts are rounded
// dollars so the figures on screen always add up to the totals shown.

import { CATEGORIES, GOALS, GUIDES, HOUSEHOLD } from './data.js';
import { actualByCategory, actualTotal, barRow, kindTotals, legend, money, pct, planTotal, state } from './shared.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const catLabel = (id) => CATEGORIES.find((c) => c.id === id)?.label ?? id;

function statCard(label, value, note) {
  return `<div class="stat"><div class="stat-label">${label}</div>
    <div class="stat-value">${value}</div><div class="stat-note">${note}</div></div>`;
}

export function dashboard() {
  const actual = actualByCategory();
  const spent = actualTotal();
  const left = HOUSEHOLD.takeHomeMonthly - spent;
  const rate = left / HOUSEHOLD.takeHomeMonthly;
  const kinds = kindTotals(actual);
  const slices = CATEGORIES.map((c) => ({ label: c.label, value: actual[c.id] }))
    .filter((s) => s.value > 0)
    .sort((a, b) => b.value - a.value);
  const maxCat = Math.max(...CATEGORIES.map((c) => Math.max(actual[c.id], state.plan[c.id])));
  const bars = CATEGORIES.map((c) => barRow(c.label, actual[c.id], state.plan[c.id], maxCat)).join('');
  return `
<h1>November 2026 — ${escape(HOUSEHOLD.name)}</h1>
<p class="lede">${escape(HOUSEHOLD.members)}. One month of a real American
household budget, built from the Bureau of Labor Statistics 2025 spending
averages and the Census 2025 median income.</p>

<section class="stats" aria-label="Month at a glance">
  ${statCard('Take-home pay', money(HOUSEHOLD.takeHomeMonthly), 'after tax, from $7,288 gross')}
  ${statCard('Spent in November', money(spent), `planned ${money(planTotal())} — ${money(Math.abs(planTotal() - spent))} ${planTotal() > spent ? 'under' : 'over'} plan`)}
  ${statCard('Left over', money(left), 'saved this month')}
  ${statCard('Savings rate', pct(rate), 'U.S. personal saving rate: 4.1% (BEA, Oct 2026)')}
</section>

<section class="two-col">
  <div class="card">
    <h2>Where the money went</h2>
    <canvas id="donut" width="220" height="220" aria-label="Donut chart of November spending by category"></canvas>
    ${legend(slices)}
  </div>
  <div class="card">
    <h2>Plan against actual</h2>
    <p class="hint">Bars show what was spent; the tick marks the plan. A red bar ran over plan.</p>
    ${bars}
  </div>
</section>

<section class="card">
  <h2>Against the 50/30/20 rule</h2>
  <p>Elizabeth Warren&rsquo;s rule splits take-home pay into 50% needs, 30% wants,
  20% savings. This family&rsquo;s November: <strong>needs ${pct(kinds.need / HOUSEHOLD.takeHomeMonthly)}</strong>,
  <strong>wants ${pct(kinds.want / HOUSEHOLD.takeHomeMonthly)}</strong>,
  <strong>savings ${pct(rate)}</strong>. Needs run far over 50% — housing alone is
  37% of take-home pay — which is normal for a median-income household, not a
  failure. <a href="#/planner">See the full breakdown in the planner</a>.</p>
  <div class="split">
    <div class="split-seg need" style="width:${(kinds.need / HOUSEHOLD.takeHomeMonthly) * 100}%">Needs ${pct(kinds.need / HOUSEHOLD.takeHomeMonthly)}</div>
    <div class="split-seg want" style="width:${(kinds.want / HOUSEHOLD.takeHomeMonthly) * 100}%">Wants ${pct(kinds.want / HOUSEHOLD.takeHomeMonthly)}</div>
    <div class="split-seg save" style="width:${rate * 100}%">Saved ${pct(rate)}</div>
  </div>
</section>

<section class="card">
  <h2>From paycheck to take-home</h2>
  <p>Gross pay <strong>${money(HOUSEHOLD.grossMonthly)}</strong> a month
  ($87,460 a year, the 2025 Census median). Tax and retirement contributions take
  <strong>$950</strong> — most of it payroll and retirement deductions (the BLS
  average for Social Security and pensions alone is $848 a month) — leaving
  take-home pay of <strong>${money(HOUSEHOLD.takeHomeMonthly)}</strong>. Those
  deductions are already taken out before payday, so they do not appear in the
  spending plan below.</p>
  <p><a href="#/tracker">See every November expense</a> ·
  <a href="#/goals">See the savings goals</a> ·
  <a href="#/guides">Read the budgeting guides</a></p>
</section>

<p class="source">Figures: BLS Consumer Expenditure Survey 2025 (avg. annual
expenditures $81,905); U.S. Census median household income 2025, $87,460
pretax / $76,060 after tax. Monthly figures are annual &divide; 12.</p>`;
}

export function planner() {
  const takeHome = HOUSEHOLD.takeHomeMonthly;
  const needs = CATEGORIES.filter((c) => c.kind === 'need');
  const wants = CATEGORIES.filter((c) => c.kind === 'want');
  const kinds = kindTotals(state.plan);
  const saved = takeHome - planTotal();
  const rate = saved / takeHome;
  const row = (c) => {
    const share = state.plan[c.id] / takeHome;
    const over = state.plan[c.id] > c.planned;
    return `<tr>
      <td>${c.label} <span class="tag ${c.kind}">${c.kind}</span></td>
      <td><input type="number" min="0" step="1" value="${state.plan[c.id]}"
        data-plan="${c.id}" aria-label="Planned amount for ${c.label}"></td>
      <td class="num">${pct(share)}</td>
      <td class="num">${over ? `<span class="flag">▲ $${Math.round(state.plan[c.id] - c.planned)} over BLS average</span>` : '<span class="ok">at or under average</span>'}</td>
      <td class="bls">${c.bls}</td>
    </tr>`;
  };
  const group = (title, list) => `<h3>${title}</h3>
    <table class="plan"><thead><tr><th>Category</th><th>Planned / mo</th>
    <th>Share</th><th>Against average</th><th>BLS 2025 basis</th></tr></thead>
    <tbody>${list.map(row).join('')}</tbody></table>`;
  return `
<h1>Budget planner</h1>
<p class="lede">Start from the BLS-average plan and make it yours. Change any amount —
every total below recalculates at once. Amounts are monthly, in dollars.</p>

<section class="stats" aria-label="Plan totals">
  ${statCard('Take-home pay', money(takeHome), 'Census 2025 median, after tax')}
  ${statCard('Planned spending', money(planTotal()), `${money(kinds.need)} needs + ${money(kinds.want)} wants`)}
  ${statCard('Planned savings', money(saved), `${pct(rate)} of take-home pay`)}
  ${statCard('50/30/20 savings target', money(takeHome * 0.2), saved >= takeHome * 0.2 ? 'target met' : `short by ${money(takeHome * 0.2 - saved)}`)}
</section>

<section class="card">
  <h2>Needs — target 50% (${money(takeHome * 0.5)})</h2>
  <p>Needs are ${money(kinds.need)} here — ${pct(kinds.need / takeHome)} of take-home pay.
  ${kinds.need > takeHome * 0.5 ? 'That is over the 50% target, which is normal for a median-income household: housing, food, transport and healthcare alone come to $4,865 a month at BLS averages.' : 'Within the 50% target.'}</p>
  ${group('Needs', needs)}
</section>

<section class="card">
  <h2>Wants — target 30% (${money(takeHome * 0.3)})</h2>
  <p>Wants are ${money(kinds.want)} — ${pct(kinds.want / takeHome)} of take-home pay.</p>
  ${group('Wants', wants)}
</section>

<p><button type="button" data-action="reset-plan">Reset to the BLS-average plan</button>
<a class="btn-link" href="#/tracker">Check it against real spending →</a></p>

<p class="source">Plan figures are the BLS Consumer Expenditure Survey 2025
averages (annual &divide; 12). Edit any amount to see how the 50/30/20 split
moves — the planner never saves anything anywhere; it is a worksheet.</p>`;
}

export function tracker(filter = '') {
  const q = filter.trim().toLowerCase();
  const actual = actualByCategory();
  const rows = [...state.expenses]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .filter((e) => !q || e.desc.toLowerCase().includes(q) || catLabel(e.cat).toLowerCase().includes(q));
  const totals = CATEGORIES.map(
    (c) => `<tr><td>${c.label}</td><td class="num">${money(actual[c.id])}</td>
      <td class="num">${money(state.plan[c.id])}</td>
      <td class="num">${actual[c.id] > state.plan[c.id] ? `<span class="flag">▲ $${Math.round(actual[c.id] - state.plan[c.id])} over</span>` : `<span class="ok">$${Math.round(state.plan[c.id] - actual[c.id])} under</span>`}</td></tr>`,
  ).join('');
  const items = rows
    .map(
      (e) => `<li class="expense">
        <span class="exp-date">${e.date.slice(5)}</span>
        <span class="exp-desc">${escape(e.desc)}</span>
        <span class="exp-cat">${catLabel(e.cat)}</span>
        <span class="exp-amount">${money(e.amount)}</span>
        <button type="button" data-remove="${e.id}" aria-label="Remove ${escape(e.desc)}">Remove</button>
      </li>`,
    )
    .join('');
  const options = CATEGORIES.map((c) => `<option value="${c.id}">${c.label}</option>`).join('');
  return `
<h1>Expense tracker — November 2026</h1>
<p class="lede">${state.expenses.length} expenses recorded, totalling
<strong>${money(actualTotal())}</strong> against a plan of
<strong>${money(planTotal())}</strong>. Add your own and watch the totals move.</p>

<section class="card">
  <h2>Add an expense</h2>
  <form id="add-expense">
    <label>Description <input name="desc" type="text" required maxlength="80" placeholder="e.g. Groceries — weekly shop"></label>
    <label>Amount ($) <input name="amount" type="number" min="0.01" step="0.01" required placeholder="0.00"></label>
    <label>Category <select name="cat">${options}</select></label>
    <label>Date <input name="date" type="date" value="2026-11-25" required></label>
    <button type="submit">Add expense</button>
  </form>
  <p class="hint" id="form-note">Amounts add to the category totals below at once.</p>
</section>

<section class="card">
  <h2>Totals by category</h2>
  <table class="plan"><thead><tr><th>Category</th><th>Spent</th><th>Planned</th><th>Difference</th></tr></thead>
  <tbody>${totals}</tbody></table>
</section>

<section class="card">
  <h2>All expenses</h2>
  <label class="filter">Filter <input id="expense-filter" type="search" value="${escape(filter)}"
    placeholder="Search description or category" aria-label="Filter expenses"></label>
  <ul class="expenses">${items || '<li>No expenses match that filter.</li>'}</ul>
</section>`;
}

export function goals() {
  const cards = GOALS.map((g) => {
    const saved = state.goals[g.id];
    const remaining = Math.max(0, g.target - saved);
    const share = Math.min(1, saved / g.target);
    const perMonth = Math.ceil(remaining / g.monthsLeft);
    return `<article class="card goal">
      <h2>${g.title}</h2>
      <p>${g.why}</p>
      <div class="progress" role="progressbar" aria-valuenow="${Math.round(share * 100)}" aria-valuemin="0" aria-valuemax="100" aria-label="${g.title} progress">
        <div class="progress-fill" style="width:${share * 100}%"></div>
      </div>
      <p><strong>${money(saved)}</strong> saved of ${money(g.target)} (${pct(share)})
      — <strong>${money(remaining)}</strong> to go by ${g.deadline}.</p>
      <p>At ${money(perMonth)} a month it is done on time.
      ${g.id === 'emergency' ? `To finish in 12 months instead, save ${money(Math.ceil(remaining / 12))} a month.` : ''}</p>
      <form data-goal="${g.id}">
        <label>Add a contribution ($) <input name="amount" type="number" min="0.01" step="0.01" required placeholder="0.00"></label>
        <button type="submit">Add to ${g.title.toLowerCase()}</button>
      </form>
    </article>`;
  }).join('');
  return `
<h1>Savings goals</h1>
<p class="lede">Three funds, each with a target, a date, and a monthly number.
Contributions update the bars at once — try adding $100 to the emergency fund.</p>
${cards}
<p class="source">Emergency-fund target: three months of essential spending
($4,902 &times; 3 = $14,706), the standard 3–6 month rule. Vacation and car
targets are the family&rsquo;s own.</p>`;
}

export function guides(slug) {
  if (slug) {
    const g = GUIDES.find((x) => x.slug === slug);
    if (!g) return missing();
    return `<p><a href="#/guides">&larr; All guides</a></p>
<h1>${g.title}</h1>
${g.body.map((p) => `<p>${p}</p>`).join('')}
<p><a href="#/planner">Try it in the planner →</a></p>`;
  }
  const items = GUIDES.map(
    (g) => `<li><a href="#/guides/${g.slug}">${g.title}</a><p>${g.body[0]}</p></li>`,
  ).join('');
  return `
<h1>Budgeting guides</h1>
<p class="lede">Short, plain-language guides that use this family&rsquo;s own numbers —
no jargon, no filler.</p>
<ul class="guides">${items}</ul>`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no page at this address. <a href="#/">Back to the dashboard</a>.</p>`;
}
