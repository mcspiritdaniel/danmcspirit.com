// Titles and summaries are HTML strings, so write "&amp;" for an ampersand.
export interface Project {
  title: string;
  href: string;
  summary: string;
  /** "Mon YYYY", shown after the title */
  date?: string;
  tags?: string[];
  desktopOnly?: boolean;
}

export type Topic = 'neoclouds' | 'iren' | 'eth' | 'other';

export interface Analysis extends Project {
  date: string;
  topic: Topic;
  /** href of the later analysis that updates this one */
  updatedBy?: string;
}

export const topics: { id: Topic; label: string }[] = [
  { id: 'neoclouds', label: 'Neoclouds & AI Infrastructure' },
  { id: 'iren', label: 'IREN' },
  { id: 'eth', label: 'Ethereum' },
  { id: 'other', label: 'Other Companies' },
];

/** Analyses shown on the homepage, in this order. */
export const featuredAnalyses = [
  '/orcl-lease-adjusted-leverage.pdf',
  '/iren-cost-of-capital.pdf',
  '/neoclouds-getting-to-the-other-side.pdf',
  '/eth-where-the-coins-went.pdf',
  '/meta-capex-cash-and-the-multiple.pdf',
];

/** Apps and lessons shown on the homepage, in this order. */
export const featuredInteractive = [
  'https://sbet-absolute-valuation.vercel.app/',
  '/finance-101-sales-multiples.html',
];

export function pick<T extends Project>(items: T[], hrefs: string[]): T[] {
  return hrefs.map((href) => {
    const item = items.find((i) => i.href === href);
    if (!item) throw new Error(`No project with href ${href}`);
    return item;
  });
}

export const howIWork: Project[] = [
  {
    title: "Methodology &amp; Process: AI-Assisted Research",
    href: "/methodology-and-process.pdf",
    date: "Oct 2026",
    summary: "AI made building a valuation model cheap, and made checking it the job. This is how I work with Claude, from framing what a price already assumes to shipping a live model a reader can challenge, with a human call at every step. In a model, the second-worst outcome is a wrong number. The worst is a right number removed on purpose.",
  },
  {
    title: "What It Actually Takes to Trust AI-Built Analysis",
    href: "/sbet-build-process.pdf",
    date: "Aug 2026",
    summary: "An account of building an institutional-grade valuation model with AI, and of the eight times it was wrong. Not one was an arithmetic error. Every one was a claim about the output — a stale figure from an earlier build, a crossed reference, a share basis that didn't match the line beside it. What caught them was a regression harness, a second AI system with no stake in the first one's conclusions, and review. The work didn't shrink; it moved from construction to verification.",
  },
  {
    title: "Value Creation Framework",
    href: "/value-framework.pdf",
    date: "Oct 2026",
    summary: "The principles that guide my work as an investor and builder. How capital allocation determines whether value gets created or destroyed. Price vs value, leverage, risk, verification, and why the discipline of the work matters more than getting lucky.",
  },
];

/** Newest first. */
export const analyses: Analysis[] = [
  {
    title: "IREN: Dilution",
    href: "/iren-dilution.pdf",
    date: "Dec 2026",
    topic: "iren",
    summary: "Issuing shares always dilutes ownership, but it destroys value only when the shares sell below NAV. Using my IREN NAV model, this analysis shows what selling stock near $13 to fund the build would cost holders in each scenario: ~$2 a share in the base case, ~$17–21 if GPU prices hold, while in a glut it’s the new buyers who lose. The first slice of stock costs the most, which makes prepayments and asset-backed debt the better ways to fill the gap.",
  },
  {
    title: "IREN: Cost of Capital",
    href: "/iren-cost-of-capital.pdf",
    date: "Dec 2026",
    topic: "iren",
    summary: "IREN’s cost of capital, measured at market value instead of filed rates. The long-dated converts pay 0–1% coupons but trade at 13–19% yields, which lifts the WACC from ~9% on filed debt costs to ~14–15% at market. At $12.06, my base case implies the stock is priced at about that market cost of capital, with prepayments on new deals the cheapest money left.",
  },
  {
    title: "ORCL: Leverage Scenarios",
    href: "/orcl-lease-adjusted-leverage.pdf",
    date: "Dec 2026",
    topic: "other",
    summary: "We ran base and stress scenarios on Oracle’s balance sheet as its AI data-center buildout ramps. The leverage story sits in the leases: net debt to EBITDA was about 2.0x excluding leases at November 30, 2026, but 2.8x on Oracle’s own lease-adjusted definition (3.1x counting prepayments due back to customers). On our model, as $263B of signed data-center leases start, the base case runs near Oracle’s 3.5x target through FY28 before easing, while the stress case runs above it from FY27 through FY29.",
  },
  {
    title: "Neoclouds: After Huang's Return",
    href: "/neoclouds-after-huangs-return.pdf",
    date: "Nov 2026",
    topic: "neoclouds",
    summary: "A one-slide update to Getting to the Other Side, after Nvidia reinstated Jensen Huang on Nov 23. Neocloud shares won back ~60–85% of their four-day fall, but value if they cross the build at breakeven moved only ~1–5%. What changed is the market’s charge for the risk of not getting there: CoreWeave and Nebius now trade at ~70–95% of breakeven value, IREN at ~37–44%.",
  },
  {
    title: "Neoclouds: Getting to the Other Side",
    href: "/neoclouds-getting-to-the-other-side.pdf",
    date: "Nov 2026",
    topic: "neoclouds",
    updatedBy: "/neoclouds-after-huangs-return.pdf",
    summary: "CoreWeave, Nebius and IREN are spending years building faster than they earn, so their equity is a bet on getting to the other side of the build: funded through 2031, with no default and today’s holders diluted but not wiped out. Even if prices per MW only cover the cost of capital, crossing is worth ~1.3–3x today’s share prices, which need ~60–80% odds for CoreWeave and Nebius and ~30–40% for IREN. The deck works through the bridge, the toll and the other side, and the question it leaves the reader is whether their own odds of crossing beat what the price needs.",
  },
  {
    title: "IREN: What Book is Worth",
    href: "/iren-what-book-is-worth.pdf",
    date: "Nov 2026",
    topic: "iren",
    summary: "IREN's shares trade near book value (~$12.6 a share at Sep 30, 2026), but book isn't a floor: assets are ~4x equity, and most of that equity rests on ~$6.3B of GPUs and other hardware. A 25% markdown on that hardware would cut book to ~$9 a share, and an ~80% markdown would erase it. With GPU pricing rising for now, these are stress cases.",
  },
  {
    title: "Neoclouds: What the Prepay is Worth",
    href: "/neoclouds-what-the-prepay-is-worth.pdf",
    date: "Nov 2026",
    topic: "neoclouds",
    summary: "A customer prepayment isn’t free money: it’s worth the funding it replaces, about $2–3M a year per MW at IREN’s ~14% cost of capital and roughly half that at ~6%. It changes who funds a neocloud’s capacity, not what that capacity earns. Even IREN’s Microsoft contract comes down to the cost of capital and what’s left after year 5.",
  },
  {
    title: "Neoclouds: NVDA Q3 Pricing &amp; Policy",
    href: "/neoclouds-nvda-q3-pricing-policy.pdf",
    date: "Nov 2026",
    topic: "neoclouds",
    summary: "Pricing and Policy (Nov 2026): what Nvidia’s Q3 FY27 results and commentary mean for neocloud rents, GPU costs and support.",
  },
  {
    title: "Neoclouds: The Breakeven Frontier",
    href: "/neoclouds-breakeven-frontier.pdf",
    date: "Nov 2026",
    topic: "neoclouds",
    summary: "What must a new megawatt of neocloud capacity earn? At a ~14% marginal cost of capital, breakeven is ~$16–19M per MW a year, against ~$20–25M on new long-term deals at CoreWeave, Nebius and IREN. The ~$1–9M cushion holds only if today’s prices do.",
  },
  {
    title: "Neoclouds: Funding the Build",
    href: "/neoclouds-funding-the-build.pdf",
    date: "Nov 2026",
    topic: "neoclouds",
    summary: "After Q3 2026 results, CoreWeave, Nebius and IREN all pay roughly 14% on their newest debt. On the assets already running, they earn about 9–24% before depreciation (EBITDAR on invested capital), against the ~26–34% needed to recover that cost over a 4–6 year life. Growth adds value only if new contracts earn well above today’s book. If prepaid and secured funding shrinks in 2027, CoreWeave and Nebius would each need new equity worth roughly 20–30% of their market value. Slide 2 sets out the five assumptions behind these numbers and which way each one cuts.",
  },
  {
    title: "Nvidia: Valuation After Drawdown",
    href: "/nvda-valuation-after-drawdown.pdf",
    date: "Nov 2026",
    topic: "other",
    summary: "An absolute and relative valuation of Nvidia, built in the days around Jensen Huang’s resignation. Against chip stocks, the CEO news cost ~$30–36 a share; net of the exit, a probability-weighted DCF puts value at ~$145–175, with the full range running ~$55–295. At ~$166 (Nov 12 close), the price sits inside it: less a mispricing than a bet on whether FY28 demand holds.",
  },
  {
    title: "ETH: Where the Coins Went",
    href: "/eth-where-the-coins-went.pdf",
    date: "Nov 2026",
    topic: "eth",
    summary: "ETH on exchanges has fallen to a near-decade low, but the coins moved into staking (~42M since 2020) rather than out of the market. This follow-up to Parts 1 and 2 finds the exchange balance has tracked price rather than led it, explaining about 2% of the next 90 days’ return.",
  },
  {
    title: "IREN: Book Value",
    href: "/iren-funding-book-value.pdf",
    date: "Nov 2026",
    topic: "iren",
    summary: "IREN’s October share sales, about $630m at roughly $36 a share, lifted book value from $12.57 to $13.54 a share. This one-page follow-up to my Texas pause analysis explains why selling above book doesn’t mean selling above value, and why losses, net of stock compensation, pull book back down by about $0.37 a share each quarter.",
  },
  {
    title: "IREN: TX Pause",
    href: "/iren-texas-pause-and-funding.pdf",
    date: "Nov 2026",
    topic: "iren",
    summary: "A per-share look at what a prolonged Texas grid pause would cost IREN: roughly $2–8 a share, partly offset by pacing construction. How the remaining ~$8bn is funded, debt or equity, matters as much as the pause itself.",
  },
  {
    title: "Texas Grid: Data Center Approvals",
    href: "/tx-approvals.pdf",
    date: "Nov 2026",
    topic: "neoclouds",
    summary: "Since August, Texas has paused the grid study and switch-on of new large data centers, along with their environmental permits, while the state audits a queue of roughly 474 GW. These two slides map how a data center of 75 MW and up gets onto the ERCOT grid, where each step stands today, and who can change it: the pauses rest on the governor’s directives, while ending the data center tax breaks would take a new law. It’s a general guide to the process rather than a view on any company, built from ERCOT, state agency and statutory sources as of November 2026.",
  },
  {
    title: "ETH Part 2: The Bond and The Money",
    href: "/eth-the-bond-and-the-money.pdf",
    date: "Nov 2026",
    topic: "eth",
    summary: "Part 2 tests whether usage is turning into demand to own ETH, through the bond (staking) and the money (ETH held as a reserve). Value secured on Ethereum and long-term holding have both grown since 2024, yet the price hasn’t followed, and the deck sets out what that means for today’s valuation.",
  },
  {
    title: "Neoclouds: Business Models or Balance Sheets",
    href: "/neocloud-sorting-nov-2026.pdf",
    date: "Nov 2026",
    topic: "neoclouds",
    summary: "A test of whether the market is pricing the neoclouds’ business model or each company’s balance sheet. Net of the Nasdaq, roughly 65–80% of CRWV, NBIS and IREN’s daily moves are shared, and SPCX, the better-capitalized rival, barely moves with them. The one early sign of differentiation is NBIS: on days CoreWeave’s 2032 bonds sold off since October, it fell ~1% against ~3% for CRWV, though that rests on only 5–9 sessions and isn’t a bottom call.",
  },
  {
    title: "ETH Part 1: More Lanes, Less Toll",
    href: "/eth-more-lanes-less-toll.pdf",
    date: "Nov 2026",
    topic: "eth",
    summary: "Ethereum keeps widening its “road” before traffic arrives, so the toll that gets burned has fallen ~99% since 2024 and now offsets only ~2% of new ETH issuance. Using on-chain data from the last three gas-limit increases, I model what Glamsterdam’s added capacity does to fees: unless traffic roughly doubles first, the toll goes to near zero. Fees won’t carry ETH’s price by design, so the value has to rest on staking and ETH as money, which the next installment tests.",
  },
  {
    title: "IREN: Repricing Update",
    href: "/iren-repricing-update.pdf",
    date: "Oct 2026",
    topic: "iren",
    summary: "Heading into IREN’s November 5 print, this update re-solves my valuation model for the cost of capital at the ~$24 close. The price implies a WACC of ~12.3%, about 1.3 points above the ~11% modeled, a premium that widened even as Treasuries eased. Taking the options market’s implied move for earnings week, a 1σ move to ~$19 or ~$30 is worth about half a point of WACC either way, while a two-quarter Horizon delay costs only ~$1.4 a share.",
  },
  {
    title: "INTC: What the Price Needs",
    href: "/intc-what-the-price-needs.pdf",
    date: "Oct 2026",
    topic: "other",
    summary: "A read on Intel after its Q3 2026 report. At ~$66, the stock needs ~$2.20–3.30 of annual EPS at 20–30x, against a ~$2.08 Q3 run rate and ~$1.00 implied by the Q4 guide. A revenue bridge built from the 8-K and the earnings call shows the guide-down is a client destock, larger than the company's entire ~$1bn decline, while data center keeps growing, so there's no urgency to own the shares before the January guide, in our view.",
  },
  {
    title: "META: Capex, Cash and the Multiple",
    href: "/meta-capex-cash-and-the-multiple.pdf",
    date: "Oct 2026",
    topic: "other",
    summary: "Meta now spends ~89% of its operating cash flow on capex and has ~$810bn committed beyond its balance sheet, as financing shifts from cash to debt to new equity: ~$37.5bn priced on October 26, with a ~$60bn ATM to follow. A reverse DCF shows that at ~$631 the price asks for ~17% revenue growth a year for a decade, against ~12% at the 2021 peak, and the higher hurdle rate explains all of the gap. Built entirely from SEC filings and audited against every earnings release since 2019, with the 2022 metaverse drawdown as the reference case.",
  },
  {
    title: "IREN: What's Underneath",
    href: "/iren-whats-underneath.pdf",
    date: "Oct 2026",
    topic: "iren",
    summary: "As credit markets repriced neocloud debt, I asked what that means for IREN's valuation, its funding plan and its downside. The analysis ties FINRA TRACE bond prices and Treasury yields to the WACC implied by IREN's share price, reconciles management's funding guidance with my own model, and stress-tests how much the valuation can absorb. Every figure is a full recalculation, audited and sourced to primary filings.",
  },
  {
    title: "Neoclouds: Cost of Capital",
    href: "/neocloud-cost-of-capital.pdf",
    date: "Oct 2026",
    topic: "neoclouds",
    summary: "A survey of the cost of capital at CoreWeave, IREN, Nebius and SpaceX, prompted by CoreWeave's ~15% bond yields and SpaceX's third-quarter results. Against an investment-grade contract, the neoclouds borrow about as cheaply as SpaceX; the gap opens on the dollar no contract backs, which costs them ~13–22% against ~10–14% for SpaceX. The market is pricing that marginal dollar rather than the average cost of capital, and SpaceX's edge lies in how much it has already raised, not in what it pays.",
  },
  {
    title: "IREN: Repricing",
    href: "/iren-repricing.pdf",
    date: "Oct 2026",
    topic: "iren",
    updatedBy: "/iren-whats-underneath.pdf",
    summary: "As credit markets repriced neocloud debt, I asked what that means for IREN's valuation and its funding plan. The analysis ties FINRA TRACE bond prices and Treasury yields to the WACC implied by IREN's share price, then reconciles management's FY27 funding guidance with my own model. Every figure is a full recalculation, audited and sourced to primary filings.",
  },
  {
    title: "IREN: What ~$35 Discounts (October Update)",
    href: "/iren-october-update.pdf",
    date: "Oct 2026",
    topic: "iren",
    summary: "An October update to my IREN analysis after the stock fell ~16% in a week to ~$35. Re-running the same model shows what the new price discounts, about 11% of the recent pricing gain reversing or GPUs lasting ~4.5 years instead of 5, and how quickly value falls beyond that: roughly $8 a share per 10 points of pricing reversal. Two sensitivity matrices map the downside across pricing, GPU life, cost of capital and utilization.",
  },
  {
    title: "IREN Prepayment Illustration",
    href: "/iren-customer-prepayments.pdf",
    date: "Oct 2026",
    topic: "iren",
    summary: "A prepayment is a loan from the customer, repaid in service: in an illustrative $100m GPU purchase that is 50% prepaid, the company funds ~$50m at the peak instead of ~$100m, but the capex is still $100m. IREN's recent contracts have ~45-55% of GPU capex payable upfront (FY26 results), which eases the build-phase funding gap without making the build free.",
  },
  {
    title: "IREN: Power, Pricing and Funding",
    href: "/iren-power-pricing-funding.pdf",
    date: "Oct 2026",
    topic: "iren",
    updatedBy: "/iren-october-update.pdf",
    summary: "An independent valuation of IREN testing whether scarce powered capacity in Texas helps or hurts the company. At ~$42 a share in October 2026, the price assumes today's pricing, utilization and financing persist, and the bigger risks are contract pricing, GPU lives and funding a ~$55bn build rather than the Texas queue.",
  },
  {
    title: "ETH Valuation Analysis: Agentic Finance",
    href: "/eth-valuation-analysis-agentic-finance.pdf",
    date: "Sep 2026",
    topic: "eth",
    summary: "A two-slide analysis of what ETH's price actually rests on. Fees support roughly 9% of today's price. Read through a security-budget rule, the price instead needs Ethereum to secure ~$2.3T of stablecoins and tokenized assets by 2035. A second lens converts a ~$4T agentic revenue estimate into the balances behind it, and finds today's price needs only ~0.5% of them on Ethereum, if the assets follow the revenue.",
  },
  {
    title: "SBET Discount & Return Analysis",
    href: "/sbet-discount-return-analysis.pdf",
    date: "Sep 2026",
    topic: "eth",
    summary: "Sharplink holds almost nothing but ETH, yet its stock has traded below the value of those net assets on every session for a year. Rebuilt from primary filings, the analysis shows the discount's swings fade within weeks, but only back to about 0.8× NAV, while ETH drives about three-quarters of the stock's moves. With the market not closing the gap, the question shifts to management and what it can do to grow ETH per share.",
  },
  {
    title: "LINEA Return Decomposition",
    href: "/linea-return-decomposition.pdf",
    date: "Sep 2026",
    topic: "eth",
    summary: "A daily log-return decomposition of the LINEA token, splitting every price move into four terms that add exactly: ETH, network fees, the valuation multiple, and circulating supply. Built from primary on-chain data — 252,887 transfer events replayed from the genesis mint, supply reconciled to the token contract to the wei, and network fees computed block by block — with no explorer labels or aggregator figures. The result: since the dual burn went live, 38 million tokens burned against 16 billion unlocked, and a market paying 176× fees for adoption that has not yet arrived.",
  },
  {
    title: "SBET Return Contribution",
    href: "/sbet-return-contribution.pdf",
    date: "Sep 2026",
    topic: "eth",
    summary: "Sharplink holds ETH, but owning the stock is not the same as owning the asset. Decomposing thirteen months of returns separates what came from ETH, what came from the multiple the market puts on net asset value, and what leaked away in dilution. The mix depends on how long you hold — the multiple drove half of a single day's move and a third of the period, because it mean-reverts and ETH doesn't.",
  },
  {
    title: "IREN Valuation Analysis",
    href: "/iren-valuation-analysis.pdf",
    date: "Sep 2026",
    topic: "iren",
    summary: "IREN is two investments stacked: a data centre building, and a decision to fill it with hardware rather than lease it out. With a third of its capital in real estate and more than 80% of announced capacity still to be built, the market is paying for contract pricing less than where the company signs today.",
  },
  {
    title: "CRWV &amp; NBIS: The Debate Is Depreciation. The Difference Is Funding.",
    href: "/neocloud-asset-life.pdf",
    date: "Aug 2026",
    topic: "neoclouds",
    summary: "Whether book life reflects the economic life of the hardware is now central to the AI infrastructure trade. Nowhere more so than in neoclouds, the specialized cloud providers that help make AI possible.",
  },
  {
    title: "The AI Capex Question: Value or Mirage",
    href: "/hyperscaler-capex-roic.pdf",
    date: "Aug 2026",
    topic: "other",
    summary: "Five companies — Google, Microsoft, Meta, Amazon, Oracle — are pouring unprecedented capital into AI infrastructure. Growth isn't the question. Value creation is.",
  },
  {
    title: "Valuing Ethereum: The Agentic Upside",
    href: "/eth-valuation-analysis.pdf",
    date: "Aug 2026",
    topic: "eth",
    summary: "Valuing Ethereum's potential in the agentic economy. Our approach is a five segment valuation model that treats ETH as programmable infrastructure. Includes sensitivities on what AI agent settlement could do to the valuation.",
  },
  {
    title: "Valuing SPCX: Four Businesses, Four Costs of Capital",
    href: "/spcx-valuation-analysis.pdf",
    date: "Jul 2026",
    topic: "other",
    summary: "SpaceX is more than one business, and each carries its own risk. This presentation introduces a sum-of-the-parts valuation of Space, Connectivity, AI, and Expansion, each priced at its own cost of capital rather than blended into a single company-wide discount rate.",
  },
];

export const apps: Project[] = [
  {
    title: "Interactive Math Lessons",
    href: "/classroom/index.html",
    date: "Oct 2026",
    summary: "Three interactive teaching tools I built with Claude for two math classes I guest taught in the local public school system. Students drag points to see average rate of change, slide parabolas to see how equations reshape graphs, and watch a looping walkthrough of polynomial skills.",
    tags: ["html", "javascript", "claude chat"],
  },
  {
    title: "SBET Absolute Valuation",
    href: "https://sbet-absolute-valuation.vercel.app/",
    date: "Aug 2026",
    summary: "Digital asset treasury companies get valued on ETH per share, a metric that rises on any buyback at any price and never registers a dollar of operating expense. This model puts NAV per share beside it and prices the warrant stack properly — treasury stock method where warrants are in the money, a Black-Scholes deduction where they are not. The anchor is what SBET is worth if management never touches the capital markets again; everything above that line is what you are paying for the machine.",
    tags: ["ms excel", "claude chat + design + code"],
    desktopOnly: true,
  },
  {
    title: "ETH Valuation Analysis",
    href: "https://eth-valuation-analysis.vercel.app/",
    date: "Jul 2026",
    summary: "A sum-of-the-parts DCF that values ETH as programmable infrastructure, modeling composability, restaking, and agentic settlement as calibrated overlap rather than a comp-multiple guess. Built as a single dial-able valuation with no bull/base/bear scenarios. Simply adjust any assumption and watch one number, value per ETH, update live.",
    tags: ["ms excel", "claude chat + design + code"],
    desktopOnly: true,
  },
  {
    title: "SpaceX (SPCX) Valuation Analysis",
    href: "https://spcx-valuation-analysis.vercel.app/",
    date: "Jul 2026",
    summary: "SpaceX defies a single valuation line. This sum-of-the-parts framework breaks the business into its constituent segments and lets you stress-test the assumptions that drive the range. Rebuilt from Excel into an interactive app you can actually challenge.",
    tags: ["ms excel", "claude chat + design + code"],
    desktopOnly: true,
  },
  {
    title: "LINEA Valuation Analysis",
    href: "https://linea-valuation-analysis.vercel.app/",
    date: "Jun 2026",
    summary: "A DCF and fee-multiple framework for the Linea protocol. This is the kind of model that usually lives buried in a spreadsheet, rebuilt as an interactive tool you can actually steer.",
    tags: ["ms excel", "claude chat", "cursor"],
    desktopOnly: true,
  },
  {
    title: "RPN Financial Calculator",
    href: "https://rpn-financial-calculator.vercel.app/",
    date: "Jun 2026",
    summary: "A browser-based replica of the HP 12c RPN financial calculator, the desk classic a generation of analysts learned on, including yours truly, faithfully rebuilt for the web.",
    tags: ["hp 12c", "claude chat", "cursor"],
    desktopOnly: true,
  },
];

export const lessons: Project[] = [
  {
    title: "Finance 101, Lesson 1: Sales Multiples and Capital",
    href: "/finance-101-sales-multiples.html",
    date: "Oct 2026",
    summary: "A low sales multiple can still be expensive. This interactive lesson shows why price-to-sales and annualized revenue mislead for capital-intensive companies: three hypothetical companies with the same sales, growth and margin turn out to be worth roughly 4x apart, because the multiple hides how much capital growth requires and what it earns. Step through the frames, then set a market price and see what return on new capital it assumes.",
    tags: ["html", "javascript", "claude chat"],
  },
  {
    title: "Finance 101, Lesson 2: Average ROIC vs. Return on New Capital",
    href: "/finance-101-roic-new-capital.html",
    date: "Oct 2026",
    summary: "A company’s average return on capital blends old and new investment, so when spending surges, the average lags what the new dollars actually earn. This lesson applies the idea to Microsoft and Oracle using their 10-K and 10-Q filings, and includes a back-solve tool for what new capital must earn to hold today’s ROIC.",
    tags: ["html", "javascript", "claude chat"],
  },
  {
    title: "Finance 101, Quick Take: The Math of Drawdowns",
    href: "/finance-101-drawdown-breakeven.pdf",
    date: "Nov 2026",
    summary: "Losses and gains aren’t symmetric: a 50% drawdown needs a 100% gain just to get back to even, and at a 6–10% annual return, that recovery could take roughly 7–12 years. The required gain follows L / (1 − L), so the climb back steepens quickly as losses deepen, which is why avoiding the large drawdown often matters more than capturing the next rally. I put this together after the recent declines in the neocloud names, but the math applies to any position or portfolio.",
    tags: ["claude chat"],
  },
];

export const featuredModels: Project[] = [
  {
    title: "IREN · NAV Model · v1.0.1, Dec 2026",
    href: "/financial-models",
    summary: "A bottom-up NAV model for IREN, built site by site and risked by stage, using a structure and method inspired by my years covering E&amp;Ps on the sell side. It values each site from its deal terms and rolls them up into quarterly income statements, balance sheets, cash flows and a NAV per share. My base case yields ~$17 a share, most sensitive to price per MW. Every blue cell is an input you can change.",
  },
  {
    title: "Neoclouds: What the Build Really Costs · v1.1, Dec 2026",
    href: "/financial-models",
    summary: "Value Creation v1.1 builds the cost of capital for CoreWeave, Nebius and IREN by funding layer: investment-grade contracts near ~8%, everything else ~14%, for up to ~13–14% across the build planned to 2031. At Dec 4 closes the stocks imply about that, or 2027–31 deals at ~$16–20M per MW a year, and every input can be changed to test your own view. Builds on Testing Value Creation (v1.0) and the scenarios in “Getting to the Other Side.”",
  },
];
