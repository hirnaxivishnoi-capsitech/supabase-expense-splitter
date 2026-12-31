export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface Article {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedAt: string;
  excerpt: string;
  intro: string;
  sections: ArticleSection[];
}

export const ARTICLES: Article[] = [
  {
    slug: 'how-to-split-trip-expenses-fairly',
    title: 'How to Split Group Trip Expenses Fairly Without Awkwardness',
    category: 'Travel',
    readTime: '4 min read',
    publishedAt: 'December 31, 2026',
    excerpt:
      'A simple system for tracking hotels, cabs, food, and tickets on group trips so everyone enjoys the vacation and settles up in one pass.',
    intro:
      'Group trips are easiest to remember when nobody is chasing receipts on the flight home. Most money friction on vacations does not come from people refusing to pay — it comes from vague memories of who covered what three days ago.',
    sections: [
      {
        heading: 'Agree on the rules before the first booking',
        paragraphs: [
          'Take five minutes before anyone books a hotel or cab to decide which costs go into the shared ledger. Typically, shared lodging, airport transfers, group meals, and common tickets belong in the group pot, while personal shopping, solo drinks, and optional excursions stay individual.',
        ],
        bullets: [
          'Decide whether meals are split equally or only among the people who ate.',
          'Pick one currency for the group ledger when traveling abroad.',
          'Set a target date to settle up — for example, within three days of returning.',
        ],
      },
      {
        heading: 'Log every shared expense the moment it happens',
        paragraphs: [
          'Waiting until the end of the trip guarantees missing cab fares and forgotten snacks. Entering the amount, payer, and participants right after paying takes ten seconds and prevents guesswork later.',
          'When someone pays for only part of the group — such as three people sharing a cab out of five travelers — uncheck the members who did not participate so their balances stay fair.',
        ],
      },
      {
        heading: 'Settle once using simplified transfers',
        paragraphs: [
          'Instead of reimbursing each dinner one by one, let the ledger calculate everyone’s net balance at the end. A simplified settlement plan reduces a tangled web of IOUs into a handful of direct transfers.',
          'Exporting a final PDF statement gives every traveler a clear summary before they send their payment and lets you archive the group as a clean record.',
        ],
      },
    ],
  },
  {
    slug: 'roommate-bills-guide',
    title: 'A Practical Guide to Splitting Rent, Utilities, and Groceries With Roommates',
    category: 'Shared Living',
    readTime: '5 min read',
    publishedAt: 'December 31, 2026',
    excerpt:
      'Stop juggling scattered chat messages and spreadsheets. Here is how to structure recurring flat expenses fairly every single month.',
    intro:
      'Living with roommates works best when household bills are predictable and transparent. Rent is usually fixed, but electricity, internet, water, cleaning supplies, and shared groceries change every month.',
    sections: [
      {
        heading: 'Separate fixed bills from variable spending',
        paragraphs: [
          'Rent and internet rarely fluctuate, making them easy to assign to a single payer each month with equal splits. Variable costs like electricity, gas, and pantry staples should be logged as they arrive with exact receipt amounts.',
        ],
        bullets: [
          'Fixed monthly costs: rent, broadband, society maintenance, streaming.',
          'Variable utilities: electricity, water, cooking gas.',
          'Shared household items: detergent, paper towels, cooking oil, staples.',
        ],
      },
      {
        heading: 'Handle unequal rooms transparently',
        paragraphs: [
          'If one roommate has an attached bathroom, balcony, or much larger bedroom, agree on a fair rent ratio upfront rather than revisiting it every month. Common household bills can still stay split equally among all residents.',
        ],
      },
      {
        heading: 'Close the ledger on the same day each month',
        paragraphs: [
          'Pick a fixed settlement day — such as the 1st or 5th of every month — to review balances, mark settled payments, and start the next cycle clean. Keeping a written record prevents small unpaid amounts from compounding over a lease term.',
        ],
      },
    ],
  },
  {
    slug: 'uneven-expense-splitting-math',
    title: 'Why Rounding Errors Break Group Budgets (and How Cent-Exact Splits Fix It)',
    category: 'Accounting',
    readTime: '3 min read',
    publishedAt: 'December 31, 2026',
    excerpt:
      'Splitting 100 across 3 people sounds simple until 33.33 × 3 equals 99.99. Learn how integer-cent math keeps every ledger balanced to zero.',
    intro:
      'Almost every casual spreadsheet has the same silent bug: divide a bill evenly, round each share to two decimal places, and move on. Over dozens of expenses, those missing cents create balances that refuse to hit 0.00.',
    sections: [
      {
        heading: 'The 100 ÷ 3 problem',
        paragraphs: [
          'If three friends split a 100.00 dinner and each share is rounded to 33.33, the total owed adds up to only 99.99. The person who paid the restaurant is permanently short by 0.01.',
          'With larger groups or frequent bills — say 7 colleagues splitting lunches all month — rounding drift quickly adds up to noticeable mismatches in final settlements.',
        ],
      },
      {
        heading: 'How integer-cent splitting solves it',
        paragraphs: [
          'Accurate ledgers convert the total amount into whole cents before dividing. For 100.00 (10,000 cents) split three ways, the base share is 3,333 cents (33.33) with a remainder of 1 cent. That extra 0.01 is assigned to the first participant, producing 33.34, 33.33, and 33.33 — which totals exactly 100.00.',
        ],
      },
      {
        heading: 'Why it matters for auditing and PDF reports',
        paragraphs: [
          'When every expense is strictly balanced, the sum of all group member balances is guaranteed to equal 0.00. That makes settlement plans trustworthy and ensures exported statements always reconcile cleanly.',
        ],
      },
    ],
  },
  {
    slug: 'settling-group-debts-fewest-transfers',
    title: 'How Simplified Debt Settlement Cuts Group Transfers in Half',
    category: 'Accounting',
    readTime: '4 min read',
    publishedAt: 'December 31, 2026',
    excerpt:
      'Instead of everyone paying everyone else back individually, net-balance matching turns chaotic group IOUs into the shortest possible repayment list.',
    intro:
      'Imagine four friends on a weekend trip where everyone pays for something different. If each person settles every receipt separately, you can easily end up with six or more bank transfers for a single two-day trip.',
    sections: [
      {
        heading: 'Net balances replace individual IOUs',
        paragraphs: [
          'Every person in a group only has one number that matters at the end: total amount paid minus total amount owed (adjusted for any settlements already recorded). A positive number means the group owes them; a negative number means they owe the group.',
        ],
      },
      {
        heading: 'Matching largest debtors with largest creditors',
        paragraphs: [
          'Simplified settlement algorithms sort everyone who owes money and everyone who is owed money, then match the largest debtor with the largest creditor for the smaller of the two amounts. That step repeats until every balance reaches zero.',
        ],
        bullets: [
          'Reduces redundant circular payments (A pays B, B pays C, C pays A).',
          'Minimizes transaction fees and manual bank transfers.',
          'Recalculates automatically whenever a new expense or settlement is recorded.',
        ],
      },
      {
        heading: 'Recording settlements keeps history intact',
        paragraphs: [
          'Rather than deleting old expenses when someone pays you back, recording a settlement creates a dated payment entry. That way the group keeps full proof of what was spent and how it was repaid.',
        ],
      },
    ],
  },
  {
    slug: 'monthly-shared-budget-checklist',
    title: 'The Monthly Shared Budget Checklist for Flats, Couples, and Small Teams',
    category: 'Personal Finance',
    readTime: '4 min read',
    publishedAt: 'December 31, 2026',
    excerpt:
      'A five-step monthly routine to review shared costs, clear balances, export PDF records, and keep your group finances calm.',
    intro:
      'Good shared money habits do not require complicated accounting software. A consistent 10-minute monthly review keeps everyone aligned and stops tiny misunderstandings from growing.',
    sections: [
      {
        heading: 'Your end-of-month checklist',
        paragraphs: [
          'Use the same five steps at the end of each month or after every major group event:',
        ],
        bullets: [
          'Confirm every shared receipt and bill for the period has been logged.',
          'Verify that each expense has the right payer and checked participants.',
          'Review each member’s net balance to spot any obvious typos or duplicates.',
          'Share the suggested settlement list and mark payments settled once received.',
          'Download a PDF statement for your records before starting the next month.',
        ],
      },
      {
        heading: 'When to archive a group',
        paragraphs: [
          'For one-time events like weddings, road trips, or college fests, archiving the group after all balances hit 0.00 locks the ledger in read-only mode. You can still open the history or re-download the PDF anytime without risking accidental edits.',
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug?: string): Article | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}
