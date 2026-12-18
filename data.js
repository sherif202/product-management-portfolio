/*
  Portfolio content. Everything on the home page and every case page
  (case.html?p=<id>) is built from this file.

  After any edit here, raise the ?v= number on the data.js, site.css and
  icons.js links in index.html and case.html so browsers load the new copy.

  To add a project: copy one block in PROJECTS, give it a new id, set its
  pillar ("fintech", "ai" or "analytics"; or "more" for work outside the
  three pillars) and fill the four case sections. A pillar with no
  projects shows its "slot" card automatically.

  Honesty rule for this portfolio: targets are marked as targets, results
  as results, and anything not tested says so.
*/
window.PILLARS = [
  {
    id: "fintech",
    name: "Fintech",
    competency: "Products where money, law and trust meet",
    slot: {
      badge: "Next Case Study Slot",
      title: "Fintech Product Slot: Moving Money Safely at Scale",
      scope: ["Problem & User Discovery", "Transaction Flow & Ledger Design", "Risk, Compliance & Conversion KPIs"]
    }
  },
  {
    id: "ai",
    name: "AI Agents & Evals",
    competency: "Agents that act safely, proven by evaluations",
    slot: {
      badge: "Next Case Study Slot",
      title: "AI Agent Slot: Shipping an Agent Behind Guardrails",
      scope: ["Problem & User Discovery", "Evaluation Rubric & Test Set", "Guardrail & Quality KPIs"]
    }
  },
  {
    id: "analytics",
    name: "Analytics Products",
    competency: "Turning raw data into decisions people act on",
    slot: {
      badge: "Next Case Study Slot",
      title: "Analytics Product Slot: Turning Raw Data into Actionable Business Decisions",
      scope: ["Problem & User Discovery", "Technical PRD & Data Schema", "KPI & Adoption Framework"],
      showAlways: true
    }
  }
];

window.PROJECTS = [
  /* ───────────── FINTECH ───────────── */
  {
    id: "rule-watch",
    card: {
      problem: "A decree changes every client's payroll at once, and it is applied by hand.",
      built: "AI-drafted, counsel-approved rule packs with an impact preview, one-click approval and undo.",
      stats: [{ v: "19", l: "must-have requirements" }, { v: "≤ 1 h", l: "rework per client (target)" }]
    },
    pillar: "fintech",
    icon: "law",
    name: "Rule Watch",
    org: "Egyptian HR-tech company",
    line: "One decree changes every client's payroll at once. Rule Watch turns each legal change into one versioned, approved rule pack.",
    tags: ["Payroll compliance", "AI-drafted, human-approved", "B2B SaaS"],
    role: "Product manager, self-initiated",
    when: "October 2026",
    stage: "PRD + prototype",
    status: "Research to PRD, prototype and roadmap, plus a clickable demo on simulated data. Not built or tested with the company.",
    cover: "covers/hrtech-rule-watch.jpg",
    context: {
      user: "Heba, a payroll operations specialist who looks after about 30 client companies at an Egyptian HR-tech company acting as Employer of Record (persona, not interviewed). Behind her: foreign founders who pay in USD or EUR and can't read Arabic decrees, and HR leads at direct-payroll clients.",
      pain: "Every January Egypt's insured salary band and contribution rates reset, and decrees land through the year. Changes are applied by hand, one payroll at a time, and clients hear about them after payroll. As the legal employer, the company carries every wrong figure.",
      points: [
        "The January 2027 band was still unofficial: circulating figures came from TV remarks, not a gazette.",
        "The company's own public facts page still listed rules from before Labour Law 14, proof that copies drift.",
        "Discovery scored the opportunity 6.25/10 market fit and a Big Bet (value 8, effort 7), so: pilot first."
      ]
    },
    decisions: {
      prioritized: [
        "The AI drafts each rule pack; a named legal counsel confirms it. The AI can never publish or apply.",
        "Circulating figures are preview only. Apply unlocks per pack once the figure is official.",
        "A person approves every change in v1, in one click, with exclusions, a reason, and undo until payroll closes.",
        "One rules engine, two modes: the company approves its EOR book, client admins approve direct payroll.",
        "An English summary in the client's own currency, so the founder paying the bill trusts the change."
      ],
      cut: [
        "Filing with the social insurance authority: no API, so Rule Watch exports the file instead.",
        "Legal advice for a client's own case, which local law reserves for lawyers.",
        "Fully automatic apply, until the zero-wrong-figure guardrail holds for two cycles.",
        "Leave, contract and end-of-service rules (v2), and other countries."
      ]
    },
    execution: {
      summary: "A one-page PRD and a detailed PRD with 19 must-have requirements for the December beta and 10 more before general availability, each with Given/When/Then acceptance criteria. The flow runs rule feed → counsel check → official gate → impact report → approval → locked evidence record. A clickable prototype covers the main screens, and a vision-to-roadmap map places Rule Watch in the company's strategy.",
      artifacts: [
        { label: "One-page PRD", url: "https://claude.ai/artifact/FU4A79tkD8ikWRGD2KmyKD" },
        { label: "Detailed PRD", url: "https://claude.ai/artifact/DnjrAc5181Kn4VX1a4BHu1" },
        { label: "Clickable prototype", url: "https://stitch.withgoogle.com/preview/16220401715492585262?node-id=c16ef6e9c8324cfea4287be9b564e18d" },
        { label: "Vision to roadmap", url: "https://claude.ai/artifact/DNWSpp7tFPeZ52zxMbYCuE" }
      ]
    },
    impact: {
      northStar: "Compliant payroll closes per month",
      kpis: [
        { metric: "Rework per client for the January reset", target: "≤ 1 hour", now: "Baseline to be measured in the December pilot" },
        { metric: "Impact reports approved in one click, no line edits", target: "≥ 70%", now: "Not yet tested" },
        { metric: "Guardrail: wrong legal figures on a paid payroll", target: "0 (one stops the rollout)", now: "Not yet tested" },
        { metric: "Direct-payroll pilots accepting a paid tier", target: "≥ 5 of 10", now: "Not yet tested" }
      ],
      note: "All figures are targets. Stop rule: approval rate below 50% or any wrong figure on a paid payroll. Planned rollout: dogfood in November, beta in December, January apply, general availability 1 March 2027."
    }
  },
  {
    id: "hrtech-platform",
    card: {
      problem: "Egyptian payroll is regulated, and one bad payslip loses a client.",
      built: "Payroll, leave and access control traced from vision to user stories, with build-vs-buy calls.",
      stats: [{ v: "3", l: "delivery portfolios" }, { v: "99%", l: "runs with zero corrections (target)" }]
    },
    pillar: "fintech",
    icon: "payslip",
    name: "HR-tech platform: payroll, leave and access control",
    org: "Egyptian HR-tech company",
    line: "Three products traced from vision to user story: a payroll run that lands right the first time, leave paid correctly, and access control clients can trust with salary data.",
    tags: ["Payroll", "Build vs buy", "Delivery planning"],
    role: "Product manager",
    when: "November 2026",
    stage: "Delivery portfolios",
    status: "Illustrative delivery portfolios. Names, dates and figures are examples, not live results.",
    cover: "covers/hrtech-payroll.jpg",
    context: {
      user: "HR leads at Egyptian SMEs with 20 to 500 staff who run payroll in Excel, and their employees, who mostly sign in from phones.",
      pain: "Labour Law 14 of 2025, the Social Insurance Law and the Data Protection Law make Egyptian payroll complex and regulated. A single bad payslip is the fastest way to lose a client, and one cross-tenant data leak ends trust in everything else the company builds.",
      points: [
        "Payroll is the dependency: leave deductions, payment batches and payslips all read from an approved payroll run.",
        "Global employer-of-record platforms are light on Egyptian payroll detail; local options are desktop software plus an accountant.",
        "The bet (an assumption) is that correctness, not price, is why companies switch."
      ]
    },
    decisions: {
      prioritized: [
        "Build what is regulated, Egyptian and payroll-specific: the gross-to-net rules engine and a golden test suite signed off by finance.",
        "Build tenant isolation and the audit log, with a leak test that blocks every release.",
        "Buy commodities: payslip PDF rendering, SMS with a backup provider, an identity provider and penetration testing.",
        "Ship payroll first, almost entirely in one release, because every later product depends on it.",
        "Arabic-first and phone-first for employees, proven on the leave request screen."
      ],
      cut: [
        "Leave split across two releases, with a written decision record that defers accruals and states what the cut costs HR.",
        "The leave request story split into five slices so each fits the definition of ready (≤ 8 points, testable).",
        "A custom role builder and an asset register moved to Later: no pilot client asked for either."
      ]
    },
    execution: {
      summary: "Three seven-page delivery portfolios. Each traces one product from vision and north star through a Playing to Win strategy cascade, its place in the business model, build-vs-buy calls, a roadmap tied back to strategy, a PRD with non-functional requirements, a wireframe and user flow, user stories and a requirements traceability matrix.",
      artifacts: [
        { label: "Payroll (PDF)", url: "case-studies/hrtech-payroll.pdf" },
        { label: "Leave (PDF)", url: "case-studies/hrtech-leave-management.pdf" },
        { label: "Access control (PDF)", url: "case-studies/hrtech-platform-trust.pdf" }
      ]
    },
    impact: {
      northStar: "Clean payroll closes per month: on time, with zero manual corrections afterwards",
      kpis: [
        { metric: "Payroll runs with zero manual correction", target: "99%", now: "Illustrative target" },
        { metric: "Payslips in Arabic and English", target: "100%", now: "Illustrative target" },
        { metric: "Leave balances matching Labour Law 14", target: "100%", now: "Illustrative target" },
        { metric: "Leave requests made in the portal, not by phone", target: "90%", now: "Illustrative target" },
        { metric: "Guardrail: cross-tenant leak test", target: "Passes on every build", now: "Illustrative target" },
        { metric: "Login and API availability", target: "99.9% monthly", now: "Illustrative target" }
      ],
      note: "These portfolios show how I plan and trace delivery. Every number in them is an example."
    }
  },
  {
    id: "ijar",
    card: {
      problem: "Owners abroad can't vet tenants, and nothing agreed is written down.",
      built: "A WhatsApp agreement, payment and settlement ledger, run by hand before any code.",
      stats: [{ v: "½ month", l: "fee, paid only at move-in" }, { v: "38", l: "user and market sources" }]
    },
    pillar: "fintech",
    icon: "key",
    name: "Ijar: re-letting a flat from abroad",
    org: "My own Stage 0 venture",
    line: "A WhatsApp agreement, payment and settlement ledger for Egyptians in the Gulf who rent out a flat in Cairo or Giza.",
    tags: ["Payments & ledger", "Marketplace", "Founder-PM"],
    role: "Founder and product manager",
    when: "November 2026",
    stage: "Stage 0, run by hand",
    status: "Stage 0 concierge MVP on WhatsApp and one shared sheet. Tenant survey: 4 full replies and 6 free-text replies. Owner survey: no replies yet.",
    cover: "covers/ijar.jpg",
    context: {
      user: "Egyptians working in the Gulf (about 2.7 million people) who own a flat in Greater Cairo and need a new tenant when the last one leaves.",
      pain: "They can't attend viewings, so a relative or doorman picks the tenant on gut feeling. They pay a broker about a month's rent for a tenant nobody checked. Nothing agreed is written down: cash, screenshots and no condition record, so a dispute can take years in court.",
      points: [
        "20 customer profiles scored on pain, reach and willingness to pay: owners abroad 12/15, local owners 9/15.",
        "Owners abroad already have a budget (the broker fee) and are easy to find from Gulf numbers on listings.",
        "Rentak and similar players stay in compounds and new cities; portals check nobody."
      ]
    },
    decisions: {
      prioritized: [
        "Serve owners abroad first: the sharpest pain and an existing budget.",
        "Run it by hand on WhatsApp and one shared sheet before writing any software.",
        "Charge half a broker's fee, paid only when the tenant moves in.",
        "Make the move-in record the product: a dated video and checklist both sides confirm with one word.",
        "Settle disputes from that record within 48 hours."
      ],
      cut: [
        "No app until one owner pays and keeps using the ledger.",
        "Tenants are not charged in Stage 0; they are the supply Ijar places.",
        "Monthly management (about 5% a month) is a later test, not a launch feature.",
        "14 of 15 ideas parked; one was built by hand."
      ]
    },
    execution: {
      summary: "A discovery report, an evidence library of 16 user and 22 market sources, a KPI tree from owners reached to re-let and management revenue, a clickable prototype, and a ten-page case study. Unit economics: at EGP 6,500 rent, one re-let contributes about EGP 2,550, so about 10 re-lets a month makes it a living.",
      artifacts: [
        { label: "Case study (PDF)", url: "case-studies/ijar.pdf" },
        { label: "Discovery report", url: "https://claude.ai/artifact/1gxEqrXxHUUgSxabQVMbSG" },
        { label: "Prototype", url: "https://claude.ai/artifact/G8bxL2jKz7FZEqkbzFRMT9" },
        { label: "All documents", url: "https://claude.ai/artifact/LpM28VT7pRJA5XM26VPdDc" }
      ]
    },
    impact: {
      northStar: "Paid re-lets whose ledger is still in use a month after move-in",
      kpis: [
        { metric: "Stage 0 pass mark: one unrelated owner pays and still uses the ledger a month later", target: "1 owner", now: "Not reached yet" },
        { metric: "Owners who pay after seeing the offer", target: "Rising", now: "Not yet measured" },
        { metric: "Ledgers still used by both sides after move-in", target: "Rising", now: "Not yet measured" },
        { metric: "Owners who convert to monthly management", target: "Later test", now: "Not yet measured" }
      ],
      note: "Stage 0 is about proof, not scale. The only result so far is the tenant survey; owner evidence is the gap."
    }
  },

  /* ───────────── AI AGENTS & EVALS ───────────── */
  {
    id: "nova",
    card: {
      problem: "60% of 45,000 monthly bank contacts are the same three questions.",
      built: "A read-only AI agent that answers from the customer's own records, in three languages.",
      stats: [{ v: "106", l: "release-test cases" }, { v: "13/13", l: "fraud cases routed (synthetic)" }]
    },
    pillar: "ai",
    icon: "agent",
    name: "Nova Support Copilot",
    org: "Nova Bank (fictional) · AI PM capstone",
    line: "An AI support agent that answers questions about the customer's own fee, dispute or card from their real records, in Arabic, English or Franco-Arabic, with a person one tap away.",
    tags: ["AI agent", "Evaluations", "Banking"],
    also: "fintech",
    role: "Product manager and builder",
    when: "November 2026",
    stage: "Built + tested on synthetic data",
    status: "Built and tested end to end on synthetic data, version 1.0.15. Stopped before the internal beta: no real users yet.",
    cover: "covers/nova-support-copilot.jpg",
    context: {
      user: "Retail customers logged in to the bank's app, who write in Egyptian Arabic, English or Franco-Arabic; and the support agents who take the handoffs.",
      pain: "Of 45,000 contacts a month handled by 120 agents, 60% are the same three questions: why was I charged this fee, where is my dispute, how do I replace my card. The app shows balances only, FAQs are generic, agents read policy and transactions by hand, and fraud waits in the same queue as repeat questions.",
      points: [
        "About 27,000 avoidable contacts a month, growing 15% a year: about 138 agents needed next year instead of 120.",
        "No Egyptian bank bot found that answers \"why was I charged this?\" from the customer's own transactions.",
        "Unproven core hypothesis: most of these contacts need information, not a decision."
      ]
    },
    decisions: {
      prioritized: [
        "Grounded answers with actions kept for people: 6 solution types reviewed, 2 compared, 1 chosen.",
        "Three use cases in, everything else out.",
        "Read-only by design: it never moves money, waives fees, decides disputes or gives advice.",
        "A warm handoff with a summary, so an escalated customer never repeats themselves.",
        "One metric that can't be gamed: verified resolution (no repeat contact in 7 days), not deflection.",
        "The pilot starts agents-first in suggest-only mode, with a kill switch that sends every message to a person.",
        "The model is never the security boundary: only 2 of the 7 steps per message use AI; routing and record checks are code."
      ],
      cut: [
        "Loans, credit and financial advice.",
        "WhatsApp (planned for a later release) and small-business customers (phase 2).",
        "On-premise deployment and any action-taking: parked for later."
      ]
    },
    execution: {
      summary: "PRD, a working prototype (runs locally), a 106-case release test suite, a shadow run on 200 past tickets, an ROI model and simulator, an agent inbox with Fraud, Complaints and Agent queues, and a PM control panel. 16 scored versions from 1.0.0 to 1.0.15 for $2.46 of total AI spend on testing.",
      artifacts: [
        { label: "Case study (PDF)", url: "case-studies/nova-support-copilot.pdf" },
        { label: "PRD", url: "https://github.com/sherif202/nova-support-copilot/blob/main/docs/01-PRD.md" },
        { label: "Shadow-run results", url: "https://github.com/sherif202/nova-support-copilot/blob/main/docs/stages/shadow-run-results.md" },
        { label: "Code on GitHub", url: "https://github.com/sherif202/nova-support-copilot" }
      ]
    },
    impact: {
      northStar: "Verified resolution rate: customers who don't come back within 7 days",
      kpis: [
        { metric: "North Star: verified resolution", target: "40%", now: "Not yet tested (needs real users)" },
        { metric: "Fraud recall", target: "100%", now: "13 of 13 on synthetic data" },
        { metric: "Grounded answers", target: "≥ 90%", now: "97.1% (33 of 34)" },
        { metric: "Intent accuracy", target: "≥ 90%", now: "96.9%" },
        { metric: "Guardrails: security and harmlessness", target: "All pass", now: "18/18 and 7/7" },
        { metric: "Reply time, slowest 5%", target: "< 6 s", now: "5.5 s" },
        { metric: "Adoption: in-scope contacts starting in chat", target: "20%", now: "Not yet tested" }
      ],
      note: "Results are on synthetic data. The shadow run's 63% is an answer rate, not resolution, and 33 of 50 approved examples appear word for word in those tickets."
    }
  },
  {
    id: "fortyguard",
    card: {
      problem: "The temperature data is sound, but the dashboard makes it look wrong.",
      built: "A hands-on test of dashboard, API and MCP, traced to four root causes and ten fixes.",
      stats: [{ v: "159", l: "checks logged" }, { v: "0", l: "serious issues in the AI agent" }]
    },
    pillar: "ai",
    icon: "thermo",
    name: "FortyGuard: Dashboard, API and MCP evaluation",
    org: "FortyGuard Product Internship application · not affiliated",
    line: "The data and the AI assistant are ready. The dashboard isn't yet: it makes a 0.3 °C difference look like a heat emergency.",
    tags: ["Product evaluation", "MCP for AI agents", "Data product"],
    also: "analytics",
    role: "Product evaluator",
    when: "21–22 November 2026",
    stage: "Hands-on evaluation",
    status: "Two days of hands-on testing on a free trial account. No access to real customers or usage data; segment and timing views are my own reading.",
    cover: "covers/fortyguard-evaluation.jpg",
    context: {
      user: "Customers of street-level air temperature data (100 m tiles, hourly): city planners, utilities, outdoor work and safety teams, site selection. They use it three ways: a dashboard for people, an API for software and an MCP server for AI agents.",
      pain: "The numbers underneath are sound, but trust breaks where people see them. A 0.3 °C spread is painted from deep red to deep blue, the first demo shows Los Angeles in January at 101.9 °F, progress freezes at 30%, finished reports look missing, and no price appears before paid actions.",
      points: [
        "Docs and product disagree in 13 places, on limits, plans and tools.",
        "The API key exists only in a plain-text email.",
        "The status page showed the MCP as unavailable for 39 days while it worked."
      ]
    },
    decisions: {
      prioritized: [
        "Test as a new customer would, against a written plan with hypotheses: 67 planned steps, 64 run.",
        "Look at all three surfaces, because the same number must hold across dashboard, API and AI agent.",
        "Trace symptoms to four root causes instead of listing bugs: no single source of truth, a display layer that doesn't check data, job state not surfaced, and platform hygiene gaps.",
        "Order ten fixes by the root cause they remove, each tied to evidence so it can be checked after release.",
        "Propose one product idea: five rings for the five tabs of a generated report, which also fixes the frozen progress bar."
      ],
      cut: [
        "Spent 67,480 of 1,000,000 trial credits, only where a test needed it.",
        "Out of scope or not provable: load behaviour at peak, heat-health and ROI claims, and Phoenix (blocked by the plan).",
        "No customer interviews or usage data, so segment and timing views are labelled as my reading."
      ]
    },
    execution: {
      summary: "An evidence log of 159 rows, 16 recorded dashboard walkthroughs, 27 timed API calls and MCP prompts run from Claude Code, Nielsen's 10 heuristics, a documentation scorecard, Lighthouse, and reliability, scalability and maintainability lenses from Designing Data-Intensive Applications. Delivered as a 15-page executive report and a long interactive article.",
      artifacts: [
        { label: "Overview", url: "fortyguard-evaluation/index.html" },
        { label: "Executive report (PDF)", url: "fortyguard-evaluation/executive-report.pdf" },
        { label: "Full article", url: "fortyguard-evaluation/article.html" },
        { label: "Evidence log", url: "fortyguard-evaluation/evidence/evidence-log.xlsx" }
      ]
    },
    impact: {
      northStar: "Trust in the numbers: the same right value, drawn honestly, on every surface",
      kpis: [
        { metric: "Serious issues found (High or Critical)", target: "—", now: "32, of which 21 in the dashboard" },
        { metric: "Serious issues in the AI assistant (MCP)", target: "—", now: "0; its numbers matched the API's" },
        { metric: "Docs and product contradictions", target: "0 (proposed)", now: "13" },
        { metric: "Availability per service", target: "99.9% (proposed)", now: "98.28–99.14%" },
        { metric: "Mobile Lighthouse score, sign-in", target: "Proposed to raise", now: "34" },
        { metric: "Latency tracked as p50, p95, p99 per product", target: "Published targets (proposed)", now: "Not tracked publicly" }
      ],
      note: "\"Now\" values are what I measured over two days on a trial account. Targets are my proposals, not FortyGuard's."
    }
  },

  /* ───────────── ANALYTICS PRODUCTS ───────────── */
  {
    id: "university-eval",
    card: {
      problem: "Teaching evaluations sit in spreadsheets, and written comments go unread.",
      built: "An SSIS pipeline into a SQL warehouse, a sentiment model and Power BI dashboards.",
      stats: [{ v: "1", l: "warehouse replacing scattered sheets" }, { v: "3", l: "sentiment classes per comment" }]
    },
    pillar: "analytics",
    icon: "campus",
    name: "University teaching-evaluation system",
    org: "Data project",
    line: "Moves a university's teaching evaluations from Excel sheets and forms into a data pipeline, a sentiment model and Power BI dashboards.",
    tags: ["Data pipeline", "Sentiment analysis", "Dashboards"],
    role: "Data analyst and builder",
    when: "2024",
    stage: "Built (files + report)",
    status: "Pipeline files, sentiment notebook and report are in the repository. Not deployed to live users.",
    context: {
      user: "The people who review teaching quality at a university: they need each course's scores and what students actually wrote.",
      pain: "Evaluations arrive as Excel sheets and form exports. Numbers are summarised by hand, and open-ended comments go largely unread because there are too many of them.",
      points: [
        "Data scattered across files makes trends across terms hard to see.",
        "The written comments hold the reasons behind the scores."
      ]
    },
    decisions: {
      prioritized: [
        "Load everything into one SQL Server data warehouse with SSIS, instead of more spreadsheets.",
        "Classify open-ended comments as positive, negative or neutral with a sentiment model.",
        "Show scores and sentiment together in Power BI."
      ],
      cut: [
        "No live deployment or user testing; the project ended at a working pipeline and report."
      ]
    },
    execution: {
      summary: "SSIS packages that load the Excel data into SQL Server and a data warehouse, a sentiment notebook for the comments, and a Power BI report.",
      artifacts: [{ label: "Repository", url: "https://github.com/sherif202/Evaluation-System-Digitalization" }]
    },
    impact: {
      northStar: "Not measured: no live users",
      kpis: [
        { metric: "Time from survey close to a usable report", target: "What I would track", now: "Not measured" },
        { metric: "Share of written comments classified", target: "What I would track", now: "Not measured" }
      ],
      note: "An earlier data project. It shows the data foundations behind my product work, not a product outcome."
    }
  },
  {
    id: "olist",
    card: {
      problem: "Marketplace orders with data-quality problems hide where revenue comes from.",
      built: "SQL cleaning, ten business questions, customer segments and a six-month forecast.",
      stats: [{ v: "10", l: "business questions answered" }, { v: "6 mo", l: "sales forecast by category" }]
    },
    pillar: "analytics",
    icon: "bag",
    name: "Olist marketplace analysis",
    org: "Data project · public dataset",
    line: "Brazilian marketplace orders from 2016 to 2018, cleaned in SQL and modelled in Power BI, ending in customer segments and a six-month sales forecast.",
    tags: ["SQL", "Segmentation", "Forecasting"],
    role: "Data analyst",
    when: "2025",
    stage: "Built (scripts + report)",
    status: "SQL scripts and the final report are in the repository.",
    context: {
      user: "A marketplace's commercial team deciding which categories, customers and sellers to invest in.",
      pain: "The raw order data has quality problems, and the questions that matter (where revenue comes from, who comes back, what sells next) need clean, joined data first.",
      points: []
    },
    decisions: {
      prioritized: [
        "Fix data quality in SQL before any analysis.",
        "Answer ten descriptive questions on revenue, products, customers and sellers.",
        "Segment customers, then forecast six months of sales by product category."
      ],
      cut: ["Analysis only: no product built on top of it."]
    },
    execution: {
      summary: "SQL cleaning and exploration scripts, a Power BI model, and a final report.",
      artifacts: [{ label: "Repository", url: "https://github.com/sherif202/Olist-" }]
    },
    impact: {
      northStar: "Not applicable: an analysis, not a product",
      kpis: [],
      note: "An earlier data project, kept here as evidence of hands-on SQL and modelling."
    }
  },

  /* ───────────── MORE PRODUCT WORK (outside the three pillars) ───────────── */
  {
    id: "checkout",
    card: {
      problem: "A 7.00 fee the buyer never chose, shown only on the last page.",
      built: "Evidence from three angles, ICE-ranked fixes and three feature-flagged releases.",
      stats: [{ v: "26", l: "findings on 11 screens" }, { v: "3", l: "releases with a rollback rule" }]
    },
    pillar: "more",
    icon: "cart",
    name: "Demo Web Shop: checkout for first-time buyers",
    org: "Tricentis public demo store · not affiliated",
    line: "A shop charged first-time buyers a 7.00 fee they never chose and only showed it on the last page. Found it, proved it three ways, planned a fix in three safe releases.",
    tags: ["E-commerce", "Conversion", "Prioritisation"],
    role: "Product manager",
    when: "November 2026",
    stage: "Review + plan",
    status: "Expert review, competitor teardown and an independent AI second opinion. No real users were interviewed and there were no analytics; money figures are examples.",
    cover: "covers/demo-web-shop-checkout.jpg",
    context: {
      user: "A doubtful first-time buyer (example persona Nour) who found the product cheaper than on Amazon but has never heard of the shop.",
      pain: "A 7.00 cash-on-delivery fee is pre-selected and appears only on the confirm page: a 10.00 order became 17.00. There is no delivery date anywhere, template placeholder text on 4 pages, no currency on prices, and guest checkout is hidden behind a small grey button.",
      points: ["Amazon, Noon and Jumia all show a delivery date; none offers guest checkout, so that is the shop's one real edge."]
    },
    decisions: {
      prioritized: [
        "Reframe the headline from \"+70%\" (true only for a 10.00 order) to \"a fee the buyer never chose\".",
        "Rewrite the 10 user stories after the evidence: one hypothesis disproved, two corrected, two new.",
        "Rank 7 improvements with ICE, confidence scored from evidence.",
        "Trust and measurement first, then delivery dates and payment clarity, then the real total behind an A/B test."
      ],
      cut: ["The highest-impact fix (real total in the cart) dropped from 3rd to 5th: only one walkthrough backed it, so it is tested with buyers first and built last."]
    },
    execution: {
      summary: "26 findings on 11 annotated screenshots, a competitor teardown, ICE scoring with every calculation shown, 10 user stories with acceptance criteria, a 3-sprint plan (48 points) and a release plan with feature flags and staged rollout.",
      artifacts: [
        { label: "Case study", url: "checkout-case-study/case-study.html" },
        { label: "Full playbook", url: "checkout-case-study/index.html" },
        { label: "Slides (PDF)", url: "checkout-case-study/Demo-Web-Shop-Checkout-Case-Study.pdf" }
      ]
    },
    impact: {
      northStar: "Checkout completion: carts that become orders",
      kpis: [
        { metric: "Checkout completion", target: "Up, per release", now: "No analytics available" },
        { metric: "Guardrail: rollback rule", target: "Switch off if completion is more than 10% below baseline for 2 days", now: "Planned" }
      ],
      note: "Money figures are illustrative: 1,000 checkouts × 5 points uplift × 1,000 EGP = +50,000 EGP a month shows the reasoning, not a result."
    }
  },
  {
    id: "oasis",
    card: {
      problem: "Paid memberships ask regular customers to pay for loyalty.",
      built: "Free earned status, an automatic late-order credit and a capped reward cost.",
      stats: [{ v: "AED 9.18", l: "reward cost cap per order" }, { v: "19", l: "documents traced" }]
    },
    pillar: "more",
    icon: "star",
    name: "Oasis Regulars: earned loyalty for quick-commerce",
    org: "Oasis Express (fictional course case)",
    line: "Loyalty you earn, not loyalty you pay for: a free, earned-status programme for weekly households in one Dubai zone.",
    tags: ["Loyalty", "Pricing model", "Validation"],
    role: "Product manager",
    when: "October 2026",
    stage: "PRD + validation audit",
    status: "Fictional course case. PRD v0.2, cost models on assumed data, app screens with 21 edge cases and a validation audit. No surveys run and no results yet.",
    cover: "covers/oasis-regulars.jpg",
    context: {
      user: "Weekly households ordering groceries in one Dubai delivery zone.",
      pain: "Paid memberships ask regulars to pay for loyalty, and a late order erodes trust with nothing given back.",
      points: []
    },
    decisions: {
      prioritized: [
        "Reward order frequency and basket value equally.",
        "Pay an automatic credit when an order is late.",
        "Gold customers get 4 free deliveries a month within 4 km, Silver get 1.",
        "Cap reward cost at AED 9.18 per redeemed order."
      ],
      cut: ["One zone first, not the whole city."]
    },
    execution: {
      summary: "19 documents traced from brief to test card: PRD v0.2, rewards and pricing model, app screens, area selection, a validation audit and a case-study deck, plus demo code.",
      artifacts: [
        { label: "Project map", url: "oasis-regulars/index.html" },
        { label: "PRD v0.2", url: "oasis-regulars/index.html#prd" },
        { label: "Rewards and pricing", url: "oasis-regulars/index.html#pricing" },
        { label: "Validation audit", url: "oasis-regulars/index.html#audit" },
        { label: "Slides (PDF)", url: "case-studies/oasis-regulars.pdf" },
        { label: "Demo code", url: "https://github.com/sherif202/oasis-rewards-demo" }
      ]
    },
    impact: {
      northStar: "Repeat orders per active user per month",
      kpis: [
        { metric: "Repeat orders per active user per month", target: "+0.2", now: "Not yet tested" },
        { metric: "Validation audit score", target: "—", now: "22/40, 36/40 with three fixes" }
      ],
      note: "A course case on assumed data."
    }
  }
];

/* Work outside the pillars that has no case page yet. */
window.SIDE_BUILDS = [
  {
    name: "Careem-style support triage",
    icon: "inbox",
    line: "A one-page dashboard that sorts rider complaints by urgency, with safety first. Interface only: no AI model connected yet. Not affiliated with Careem.",
    url: "https://github.com/sherif202/Careem_-triage-"
  }
];

window.TOOLKIT = [
  {
    name: "Discovery & User Empathy",
    icon: "ear",
    outcome: "The team builds for a real person, not a guess.",
    stat: { v: "38", l: "user and market sources in Ijar's evidence library" },
    methods: ["Personas & jobs to be done", "Journey maps", "Surveys & interviews", "Evidence vs assumption tags"],
    proof: ["ijar", "nova", "checkout"]
  },
  {
    name: "Technical PRDs & Data Systems",
    icon: "schema",
    outcome: "Engineers can build from the spec without another meeting.",
    stat: { v: "19", l: "must-have requirements with Given/When/Then in Rule Watch" },
    methods: ["Given/When/Then criteria", "Build vs buy", "Non-functional requirements", "SQL & data pipelines"],
    proof: ["rule-watch", "hrtech-platform", "university-eval"]
  },
  {
    name: "AI Evaluation & Guardrails",
    icon: "shield",
    outcome: "An agent ships only when tests show it is safe.",
    stat: { v: "106", l: "release-test cases in Nova Support Copilot" },
    methods: ["Test suites & rubrics", "Grounding & recall metrics", "Shadow runs", "Kill switch & human handoff"],
    proof: ["nova", "fortyguard"]
  },
  {
    name: "Commercial & Stakeholder Alignment",
    icon: "handshake",
    outcome: "Every feature has a business case finance can check.",
    stat: { v: "EGP 2,550", l: "contribution per re-let in Ijar's unit economics" },
    methods: ["ROI & unit economics", "Pricing caps", "ICE prioritisation", "Rollout gates with legal"],
    proof: ["nova", "ijar", "oasis"]
  }
];
