# Mortgage and Real Estate Calculators

16 free calculators for home buyers, owners, sellers and investors. Plain JavaScript in one file. No dependencies, no tracking, no sign up. MIT licensed.

Built by Ryan Nichols. Every calculator runs live and free at [toolkits.theleadflowpro.com](https://toolkits.theleadflowpro.com/mortgage/).

> "I don't have a mortgage company and I'm not doing no deals with no companies. I'm just putting tools out there and if you wanna use them, you can use them. They're all free."
>
> "I want them to compete with each other and go to the bottom dollar."
>
> Ryan Nichols

These tools route nobody to a lender or an agent. They help you run the real math, then make lenders and agents compete for your business.

## The calculators

| Calculator | What it answers | Slug |
|---|---|---|
| [Mortgage Payment Calculator](https://toolkits.theleadflowpro.com/tools/mortgage-payment/) | Monthly house payment with taxes, insurance and mortgage insurance. | `mortgage-payment` |
| [Home Affordability Calculator](https://toolkits.theleadflowpro.com/tools/home-affordability-calculator/) | The house price your income supports, with taxes, insurance and the lender ratios. | `home-affordability-calculator` |
| [Cash to Close Calculator](https://toolkits.theleadflowpro.com/tools/cash-to-close-calculator/) | Down payment, closing costs, escrow and prepaid interest minus your credits. | `cash-to-close-calculator` |
| [Compare Mortgage Offers](https://toolkits.theleadflowpro.com/tools/compare-mortgage-offers/) | Put three lender quotes side by side. See which one really costs less. | `compare-mortgage-offers` |
| [Which Home Loan Fits Me](https://toolkits.theleadflowpro.com/tools/which-home-loan-fits-me/) | VA, USDA, FHA or conventional. Five questions, the loans to ask about first. | `which-home-loan-fits-me` |
| [Rent vs Buy Calculator](https://toolkits.theleadflowpro.com/tools/rent-vs-buy-calculator/) | Rent or buy over the years you will stay, and the year buying pulls ahead. | `rent-vs-buy-calculator` |
| [Rent You Have Already Paid](https://toolkits.theleadflowpro.com/tools/rent-already-paid/) | Add up every rent payment you have made, with yearly increases. | `rent-already-paid` |
| [Mortgage Points and Buydown Calculator](https://toolkits.theleadflowpro.com/tools/mortgage-points-calculator/) | When buying points pays off, and what a 2/1 buydown costs the seller. | `mortgage-points-calculator` |
| [Refinance Break Even Calculator](https://toolkits.theleadflowpro.com/tools/refinance-break-even-calculator/) | How many months a refinance takes to pay back its closing costs. | `refinance-break-even-calculator` |
| [Mortgage Payoff Calculator](https://toolkits.theleadflowpro.com/tools/mortgage-payoff-calculator/) | Extra payments, one time payments or biweekly. Years and interest saved. | `mortgage-payoff-calculator` |
| [Home Equity Cash Out Calculator](https://toolkits.theleadflowpro.com/tools/home-equity-cash-out-calculator/) | Pay off debt with your equity. See the cash it frees and the honest trade offs. | `home-equity-cash-out-calculator` |
| [HELOC vs Cash Out Refinance](https://toolkits.theleadflowpro.com/tools/heloc-vs-cash-out-calculator/) | Keep your low rate and add a HELOC, or refinance it all. Side by side. | `heloc-vs-cash-out-calculator` |
| [Debt Consolidation Savings](https://toolkits.theleadflowpro.com/tools/debt-consolidation-savings/) | Compare what you pay now with one new consolidation payment. | `debt-consolidation-savings` |
| [DSCR Rental Property Calculator](https://toolkits.theleadflowpro.com/tools/dscr-rental-calculator/) | Rent against the full payment, cash flow, cap rate and cash on cash return. | `dscr-rental-calculator` |
| [Seller Net Sheet](https://toolkits.theleadflowpro.com/tools/seller-net-sheet/) | What you walk away with after the payoff, commission and closing. | `seller-net-sheet` |
| [Real Estate Commission Calculator](https://toolkits.theleadflowpro.com/tools/real-estate-commission-calculator/) | Compare what three agents would charge and what each leaves you at closing. | `real-estate-commission-calculator` |

## Try it

Open `demo/index.html` in any browser. Every form on that page is built from the specs in the library, and the answer updates as you type.

## Use it in a page

```html
<script src="mortgage-calculators.js"></script>
<script>
  var r = MortgageCalculators.run("mortgage-payment", { price: 300000, down: 5, rate: 6.5 });
  console.log(r.big, r.label); // $2,549 estimated monthly payment
</script>
```

## Use it in Node

```js
const mc = require("./mortgage-calculators.js");

const r = mc.run("refinance-break-even-calculator", { bal: 280000, cur: 7.25, nr: 6.25, cost: 6000 });
console.log(r.big, r.label); // 25 months to earn back the closing costs
console.log(r.rows);         // [["Payment now", "$1,972 a month"], ["New payment", "$1,724 a month"], ...]
```

## How it works

Every calculator reads named fields and returns the same shape:

```js
{
  big: "25 months",                          // the headline answer
  label: "to earn back the closing costs",   // what the headline means
  rows: [["Payment now", "$1,972 a month"]], // the breakdown
  cmp: [["Source", "What it says"]],         // published rules and research, with the source named
  note: "Use the rate and costs from a written Loan Estimate.",
  summary: "One line you can save or share"
}
```

Inputs can be a plain object, a `FormData`, a `URLSearchParams`, a `Map` or an HTML form. Any field you leave out uses its default.

| API | What it does |
|---|---|
| `run(slug, inputs)` | Runs a calculator with defaults filled in |
| `calculators[slug](inputs)` | Runs a calculator on exactly what you pass |
| `tools` | Every calculator's name, fields, labels, defaults, help text and FAQs, so you can build your own form |
| `defaults(slug)` | The default inputs for one calculator |
| `find(slug)` | One calculator's spec |
| `helpers.pay(principal, ratePct, years)` | The standard fixed rate monthly payment |
| `helpers.amortAt(principal, ratePct, years, months, extra, payment)` | Runs a loan month by month: paid, balance, interest, months |

## Put the hosted version on your site

Agents, loan officers, builders and anyone who helps buyers can drop the live version on their own site:

```html
<div data-leadflow="calc:mortgage-payment"></div>
<script src="https://toolkits.theleadflowpro.com/embed.js" async></script>
```

Keep the `calc:` prefix for these 16 calculators. Swap `mortgage-payment` for the slug in the table above. The [LeadFlow installation guide](https://toolkits.theleadflowpro.com/install/) shows where to paste the snippet on your platform. Its general example uses `tool:` for a different set of tools.

Check the published page on a phone. Change one input, select **Show my numbers** on the payment calculator, confirm the result updates and make sure the last row is visible. The hosted embed loads a third-party script and frame. Use the local JavaScript example above if the page must work offline.

## Where the numbers come from

Every published number a calculator shows is quoted from a named source next to it. Checked December 11, 2026:

* Fannie Mae Selling Guide B3-6-02: 36% debt to income for manually underwritten loans, up to 45% with strong credit and savings, up to 50% in Desktop Underwriter.
* Fannie Mae SEL-2025-09: no minimum credit score for Desktop Underwriter loans created on or after November 16, 2025.
* HUD Handbook 4000.1: FHA 3.5% down at a 580 score and up, 10% down at 500 to 579. FHA mortgage insurance 1.75% upfront and 0.55% a year for most loans.
* VA: funding fee 2.15% on first use with less than 5% down. USDA: 1% upfront and 0.35% a year guarantee fee.
* Freddie Mac: mortgage insurance about $30 to $70 a month per $100,000 borrowed. Closing costs 2% to 5% of the price. Fees and taxes to sell 2% to 4% of the price.
* Freddie Mac research (April 2018): one more quote saved about $1,500 on average, five quotes about $3,000. The same paper assumed one point lowers a 30 year rate about 0.25.
* Freddie Mac (February 2023): in late 2022, two quotes saved as much as $600 a year, four or more saved more than $1,200 a year.
* Texas Constitution Art. XVI, Sec. 50(a)(6): home debt up to 80% of value on a cash out loan or home equity line, a 12 day wait, and a 2% fee cap since January 1, 2018 (Texas Department of Banking).
* NAR settlement practice changes, August 17, 2024: no offers of buyer agent pay on the MLS, written buyer agreements before touring, agent pay fully negotiable.

Rules change. If you find one that moved, open an issue with the source.

## Planning tools, not advice

These calculators are for planning. They are not loan offers, legal advice or financial advice. Your lender's written Loan Estimate and your title company give the real numbers. The home equity tools quote Texas rules.

## Contributing

Issues and pull requests are welcome.

* Keep it one file with no dependencies.
* Every number a calculator shows to people needs a named source next to it.
* Run the tests before you send a change: `npm test` (Node 18 or newer).

## License

MIT. Copyright (c) 2026 Ryan Nichols. See [LICENSE](LICENSE).
