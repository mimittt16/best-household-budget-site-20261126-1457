// One place where the pages get everything they need: the household data,
// the live state and its helpers, and the charts. Pages import from here so
// no page has to know which file holds which helper.

export { CATEGORIES, GOALS, GUIDES, HOUSEHOLD, NOVEMBER_EXPENSES } from './data.js';
export {
  addExpense,
  actualByCategory,
  actualTotal,
  contribute,
  kindTotals,
  money,
  pct,
  planTotal,
  removeExpense,
  state,
} from './state.js';
export { barRow, donut, legend } from './charts.js';
