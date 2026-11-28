// The Alvarez family budget: one worked example, built from published figures.
// Income: U.S. Census median household income 2025 — $87,460/yr gross
// ($7,288/mo), $76,060/yr after tax ($6,338/mo take-home).
// Spending: BLS Consumer Expenditure Survey 2025 averages, annual ÷ 12.
// Social Security and pension contributions ($848/mo BLS average) are already
// taken out before take-home pay, so they are not in the spending plan.
// Tobacco ($30/mo average) is left out: this household does not smoke.
// See work/research.md for the full audit trail.

export const HOUSEHOLD = {
  name: 'The Alvarez family',
  members: 'Maya & Tom Alvarez, two kids',
  month: 'November 2026',
  grossMonthly: 7288,
  takeHomeMonthly: 6338,
};

export const CATEGORIES = [
  { id: 'housing', label: 'Housing', planned: 2316, kind: 'need', bls: 'BLS 2025: $27,790/yr' },
  { id: 'groceries', label: 'Groceries', planned: 541, kind: 'need', bls: 'BLS 2025 food at home: $6,491/yr' },
  { id: 'dining', label: 'Dining out', planned: 345, kind: 'want', bls: 'BLS 2025 food away: $4,142/yr' },
  { id: 'transport', label: 'Transportation', planned: 1124, kind: 'need', bls: 'BLS 2025: $13,492/yr' },
  { id: 'healthcare', label: 'Healthcare', planned: 539, kind: 'need', bls: 'BLS 2025: $6,470/yr' },
  { id: 'entertainment', label: 'Entertainment', planned: 340, kind: 'want', bls: 'BLS 2025: $4,084/yr' },
  { id: 'apparel', label: 'Clothing', planned: 168, kind: 'need', bls: 'BLS 2025: $2,010/yr' },
  { id: 'personal', label: 'Personal care', planned: 82, kind: 'need', bls: 'BLS 2025: $986/yr' },
  { id: 'giving', label: 'Giving', planned: 186, kind: 'want', bls: 'BLS 2025 cash contributions: $2,237/yr' },
  { id: 'education', label: 'Education', planned: 132, kind: 'need', bls: 'BLS 2025: $1,583/yr' },
  { id: 'misc', label: 'Miscellaneous', planned: 111, kind: 'want', bls: 'BLS 2025: $1,335/yr' },
  { id: 'alcohol', label: 'Drinks & alcohol', planned: 53, kind: 'want', bls: 'BLS 2025: $630/yr' },
];

// November 2026 actual spending, entry by entry. Totals tie out:
// actual $5,930, take-home $6,338, saved $408 (6.4%).
export const NOVEMBER_EXPENSES = [
  { id: 'e01', date: '2026-11-01', desc: 'Rent', amount: 1850, cat: 'housing' },
  { id: 'e02', date: '2026-11-01', desc: 'Car payment', amount: 310, cat: 'transport' },
  { id: 'e03', date: '2026-11-01', desc: 'Health insurance premium', amount: 385, cat: 'healthcare' },
  { id: 'e04', date: '2026-11-02', desc: 'Groceries — weekly shop', amount: 142, cat: 'groceries' },
  { id: 'e05', date: '2026-11-02', desc: 'Bus passes', amount: 90, cat: 'transport' },
  { id: 'e06', date: '2026-11-02', desc: 'Church offering', amount: 120, cat: 'giving' },
  { id: 'e07', date: '2026-11-03', desc: 'Home insurance', amount: 98, cat: 'housing' },
  { id: 'e08', date: '2026-11-03', desc: 'Car insurance', amount: 145, cat: 'transport' },
  { id: 'e09', date: '2026-11-04', desc: 'Pizza night', amount: 48, cat: 'dining' },
  { id: 'e10', date: '2026-11-05', desc: 'Electric bill', amount: 145, cat: 'housing' },
  { id: 'e11', date: '2026-11-05', desc: 'Streaming services', amount: 42, cat: 'entertainment' },
  { id: 'e12', date: '2026-11-06', desc: 'Gasoline', amount: 314, cat: 'transport' },
  { id: 'e13', date: '2026-11-06', desc: 'School supplies', amount: 52, cat: 'education' },
  { id: 'e14', date: '2026-11-07', desc: 'Dinner with friends', amount: 62, cat: 'dining' },
  { id: 'e15', date: '2026-11-07', desc: 'Haircuts', amount: 52, cat: 'personal' },
  { id: 'e16', date: '2026-11-08', desc: 'Water bill', amount: 68, cat: 'housing' },
  { id: 'e17', date: '2026-11-08', desc: 'Movie night', amount: 58, cat: 'entertainment' },
  { id: 'e18', date: '2026-11-09', desc: 'Groceries — weekly shop', amount: 128, cat: 'groceries' },
  { id: 'e19', date: '2026-11-09', desc: "Kids' shoes", amount: 68, cat: 'apparel' },
  { id: 'e20', date: '2026-11-10', desc: 'Internet', amount: 85, cat: 'housing' },
  { id: 'e21', date: '2026-11-10', desc: 'Pharmacy', amount: 64, cat: 'healthcare' },
  { id: 'e22', date: '2026-11-11', desc: 'Takeout Thai', amount: 85, cat: 'dining' },
  { id: 'e23', date: '2026-11-12', desc: 'Phone plan', amount: 70, cat: 'housing' },
  { id: 'e24', date: '2026-11-12', desc: 'Toiletries', amount: 30, cat: 'personal' },
  { id: 'e25', date: '2026-11-13', desc: 'Parking', amount: 95, cat: 'transport' },
  { id: 'e26', date: '2026-11-13', desc: 'Tutoring', amount: 80, cat: 'education' },
  { id: 'e27', date: '2026-11-14', desc: 'Lunch out', amount: 74, cat: 'dining' },
  { id: 'e28', date: '2026-11-14', desc: "Kids' soccer sign-up", amount: 120, cat: 'entertainment' },
  { id: 'e29', date: '2026-11-15', desc: 'Car maintenance — oil change', amount: 120, cat: 'transport' },
  { id: 'e30', date: '2026-11-15', desc: 'Wine', amount: 53, cat: 'alcohol' },
  { id: 'e31', date: '2026-11-16', desc: 'Groceries — weekly shop', amount: 120, cat: 'groceries' },
  { id: 'e32', date: '2026-11-16', desc: 'Winter coats', amount: 100, cat: 'apparel' },
  { id: 'e33', date: '2026-11-17', desc: 'Dentist visit', amount: 90, cat: 'healthcare' },
  { id: 'e34', date: '2026-11-18', desc: 'Breakfast cafe', amount: 76, cat: 'dining' },
  { id: 'e35', date: '2026-11-19', desc: 'Books', amount: 48, cat: 'entertainment' },
  { id: 'e36', date: '2026-11-20', desc: 'Tolls', amount: 84, cat: 'transport' },
  { id: 'e37', date: '2026-11-20', desc: 'Birthday gift', amount: 61, cat: 'misc' },
  { id: 'e38', date: '2026-11-21', desc: 'Sushi takeout', amount: 67, cat: 'dining' },
  { id: 'e39', date: '2026-11-22', desc: 'Food bank donation', amount: 66, cat: 'giving' },
  { id: 'e40', date: '2026-11-23', desc: 'Groceries — weekly shop', amount: 115, cat: 'groceries' },
  { id: 'e41', date: '2026-11-24', desc: 'Household items', amount: 50, cat: 'misc' },
];

export const GOALS = [
  {
    id: 'emergency',
    title: 'Emergency fund',
    why: 'Three months of essential spending ($4,902 a month) — the standard 3–6 month rule.',
    target: 14706,
    saved: 6200,
    deadline: 'August 2028',
    monthsLeft: 21,
  },
  {
    id: 'vacation',
    title: 'Family vacation',
    why: 'A week at the beach next summer, paid for before we go — no credit card.',
    target: 2400,
    saved: 800,
    deadline: 'June 2027',
    monthsLeft: 7,
  },
  {
    id: 'car',
    title: 'New car down payment',
    why: 'Trade in the old sedan next winter with $5,000 down, so the payment stays small.',
    target: 5000,
    saved: 1500,
    deadline: 'December 2027',
    monthsLeft: 13,
  },
];

export const GUIDES = [
  {
    slug: 'fifty-thirty-twenty',
    title: 'The 50/30/20 rule — and why a median family misses it',
    body: [
      'Elizabeth Warren set out the rule in her 2005 book All Your Worth: spend 50% of take-home pay on needs, 30% on wants, and save 20%. For the Alvarez family that would mean $3,169 on needs, $1,901 on wants, and $1,268 saved.',
      'Their real numbers are $4,900 on needs (77%), $1,030 on wants (16%), and $408 saved (6%). Housing alone is $2,316 — 37% of take-home pay — before food, transport, or healthcare. That is not a failure of willpower: the BLS averages say the typical American household spends the same way.',
      'Use the rule as a compass, not a pass/fail test. If needs run over 50%, the lever is usually housing or transport, not coffee. And if savings are under 20%, start with any fixed amount — $401 a month still builds a $14,706 emergency fund in about three years.',
    ],
  },
  {
    slug: 'pay-yourself-first',
    title: 'Pay yourself first',
    body: [
      'Saving what is left at the end of the month usually means saving nothing. Pay yourself first: move money to savings on payday, before spending starts.',
      'The Alvarez family moves $401 to savings the day the paycheck lands. It is the same $401 they would have saved anyway — but now it is saved even in a month when dining out runs $67 over plan.',
      'Start with an amount so small it feels silly, then raise it $25 every two months. A habit that survives beats a target that does not.',
    ],
  },
  {
    slug: 'emergency-fund',
    title: 'Build an emergency fund: 3–6 months of expenses',
    body: [
      'The standard advice is three to six months of living expenses in an accessible savings account. For this family, essential spending is $4,902 a month, so three months is $14,706.',
      'They have $6,200 saved — about five and a half weeks of essentials. At $401 a month, the fund is full in about 21 months. To finish in 12 months they would need $709 a month.',
      'Keep the fund in a separate savings account, not the checking account you spend from. If the money is easy to reach in an emergency and hard to reach on a whim, it is in the right place.',
    ],
  },
  {
    slug: 'track-every-dollar',
    title: 'Track every dollar for one month',
    body: [
      'You cannot fix a budget you cannot see. For one month, write down every dollar you spend — the tracker on this site is built for exactly that.',
      'The Alvarez family found their dining-out spending was $412 in November against a $345 plan. That $67 is not a disaster; it is information. Knowing it is what lets them choose next month instead of wondering where the money went.',
      'Ten minutes every Sunday is enough: add the week’s spending, compare each category with its plan, and note one thing to change next week.',
    ],
  },
  {
    slug: 'twenty-four-hour-rule',
    title: 'The 24-hour rule for wants',
    body: [
      'Any want that costs more than $50 waits 24 hours. If you still want it tomorrow, buy it. Most of the time you will not.',
      'The rule costs nothing and needs no willpower in the moment — it just moves the decision to a cooler head. The family’s November “miscellaneous” spending was $111; a month of 24-hour pauses usually cuts that line in half.',
      'Use it for the things that are easy to regret: gadgets, clothes on sale, subscriptions, and takeout when the fridge is full.',
    ],
  },
  {
    slug: 'sinking-funds',
    title: 'Sinking funds: make big costs boring',
    body: [
      'A vacation, a car down payment, or Christmas are not surprises — they happen every year. A sinking fund turns each one into a small monthly line in the budget.',
      'This family’s vacation fund needs $229 a month for seven months to reach $2,400 by June. The car fund needs $270 a month for thirteen months. Treated as monthly bills, neither one ever becomes a credit-card balance.',
      'Give every fund its own target and date, and check it monthly on the goals page. When the date arrives, the money is already there.',
    ],
  },
];
