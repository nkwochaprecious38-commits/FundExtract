export type Faq = { q: string; a: string };
export type Solution = {
  slug: string; name: string; tag: string; hero: string; sub: string; icon: string; summary: string;
  blocks: { title: string; body: string }[]; second: { title: string; body: string }[];
  faqs: Faq[]; closing: string; live: string;
};

export const SOLUTIONS: Solution[] = [
  {
    slug: "collect", name: "FundExtract Collect", tag: "Document Management", icon: "FolderInput",
    hero: "No more chasing.", sub: "Bring every capital call, notice and statement into one organized, searchable workspace the moment it arrives.",
    summary: "Upload fund documents in bulk and track each one from receipt to reviewed.",
    live: "Live in the app: secure upload, a per-user private vault, status tracking and a document inbox.",
    blocks: [
      { title: "Upload PDFs and images in seconds", body: "Drag a stack of notices into the workspace. Files are stored in a private vault that only your account can read, then queued for extraction." },
      { title: "Know what has been processed", body: "Every document carries a clear status: uploaded, processing, extracted or failed. Nothing silently disappears between receipt and review." },
      { title: "Keep a clean record", body: "Original files stay attached to their extracted data, so any figure can be traced back to the page it came from." },
      { title: "Spot problems early", body: "Failed or low-confidence documents are surfaced immediately instead of being discovered at quarter-end." },
    ],
    second: [
      { title: "Less chasing, more deciding", body: "Time spent renaming files and hunting for notices goes back to analysis and client conversations." },
      { title: "Put people where judgment matters", body: "Automation handles the routine documents. Your team reviews the exceptions." },
    ],
    faqs: [
      { q: "Which file types can I upload?", a: "PDF, PNG, JPG and WebP files up to 10 MB each. Scanned documents are supported when the text is legible." },
      { q: "Where are my files stored?", a: "In a private storage bucket protected by row-level security. Each file sits under your user ID and is not readable by any other account." },
      { q: "Does FundExtract log into GP portals for me?", a: "Not today. Collection is by upload. Automated portal retrieval is not part of the current product and we do not claim it." },
    ],
    closing: "Stop chasing documents. Start working with them.",
  },
  {
    slug: "extract", name: "FundExtract Extract", tag: "Data Management", icon: "ScanSearch",
    hero: "Turn documents into structured data.", sub: "AI reads capital calls, distribution notices, capital account statements and quarterly reports, and returns validated, reviewable fields.",
    summary: "AI-powered extraction with deterministic validation and human review.",
    live: "Live in the app: Gemini-powered extraction, schema validation, roll-forward checks, review and CSV/JSON export.",
    blocks: [
      { title: "Extract", body: "Fund, investor, dates, commitments, contributions, distributions and ending balances are pulled into a fixed schema. Anything not printed in the document stays empty rather than guessed." },
      { title: "Validate", body: "Every result is checked in code, not by the model: roll-forward arithmetic, commitment consistency and confidence thresholds raise visible warnings." },
      { title: "Review & export", body: "Confirm each document in a side-by-side review screen, then export to CSV or JSON for your reporting system." },
    ],
    second: [
      { title: "Built for alternatives, not generic OCR", body: "The schema, prompts and checks are designed around how private-fund documents are actually written." },
      { title: "Precision where it counts", body: "Arithmetic is performed by deterministic code. The model reads; it never calculates." },
      { title: "Traceable by design", body: "Each extraction stays linked to its source file and review state." },
    ],
    faqs: [
      { q: "What document types are supported?", a: "Capital calls, distribution notices, partner capital account statements, quarterly reports, and K-1 and 1099 tax forms. Other types are classified as 'other' and extracted on a best-effort basis." },
      { q: "How accurate is it?", a: "Accuracy depends on document quality. That is why every extraction carries a confidence score, arithmetic checks and a human review step. We do not promise 100% accuracy." },
      { q: "Can I correct an extraction?", a: "Yes. Fields are editable on the document page and saved with a reviewed flag." },
    ],
    closing: "Reimagine your alts data workflow.",
  },
  {
    slug: "insights", name: "FundExtract Insights", tag: "Portfolio Intelligence", icon: "ChartPie",
    hero: "See your portfolio across every fund.", sub: "Roll extracted data up into a single view of commitments, contributions, distributions and NAV by fund.",
    summary: "Aggregate extracted data into fund-level exposure and cash-flow views.",
    live: "Live in the app: the Portfolio page aggregates your reviewed extractions by fund with charts.",
    blocks: [
      { title: "A portfolio view built from your documents", body: "Extracted figures roll up by fund, so you can compare NAV, called capital and distributions without opening a spreadsheet." },
      { title: "Cash-flow visibility", body: "Capital calls and distributions are grouped by period so upcoming liquidity needs are easy to see." },
      { title: "Always tied to source", body: "Every number in the portfolio view links back to the document that produced it." },
    ],
    second: [
      { title: "Steer with clarity", body: "Move from file-by-file reading to portfolio-level questions." },
      { title: "Drive operational excellence", body: "Fewer manual roll-ups means fewer reconciliation errors." },
    ],
    faqs: [
      { q: "Does this include underlying portfolio-company data?", a: "No. Insights works at fund level using the fields extracted from your documents. Look-through holdings data is not part of the current product." },
      { q: "Does it use data from other clients?", a: "Never. Your portfolio view is built solely from documents you upload." },
    ],
    closing: "See beyond the file. Understand your portfolio.",
  },
  {
    slug: "tax", name: "FundExtract Tax", tag: "Tax Documents", icon: "ReceiptText",
    hero: "Tax season, with less hassle.", sub: "Process K-1 and 1099 documents through the same extraction and review flow as the rest of your alternatives paperwork.",
    summary: "K-1 and 1099 recognition inside the standard extraction workflow.",
    live: "Live in the app: K-1 and 1099 are recognised document types (Professional plan and above).",
    blocks: [
      { title: "Recognise tax forms automatically", body: "K-1 and 1099 documents are classified on upload and routed through the same schema-validated extraction." },
      { title: "One workflow for every document", body: "Capital activity and tax paperwork live in the same vault with the same review controls." },
      { title: "Verified totals", body: "Reconciliation warnings flag figures that do not add up so they are checked before they reach a preparer." },
    ],
    second: [
      { title: "Stronger collaboration", body: "Export clean CSV for your CPA instead of forwarding a folder of PDFs." },
      { title: "Less manual re-keying", body: "Reduce the copy-and-paste step between PDF and spreadsheet." },
    ],
    faqs: [
      { q: "Which tax documents are recognised?", a: "Schedule K-1 and Form 1099 are recognised document types today." },
      { q: "Is this tax advice?", a: "No. FundExtract extracts data. It does not prepare returns or give tax advice. Always have a qualified preparer review." },
    ],
    closing: "Simplify taxes for alts.",
  },
];

export type Industry = { slug: string; name: string; hero: string; sub: string; pains: { title: string; body: string }[]; dna: { title: string; body: string }[]; faqs: Faq[] };
export const INDUSTRIES: Industry[] = [
  { slug: "wealth-managers", name: "Wealth Managers", hero: "Elevate client relationships with smarter document and data automation.",
    sub: "Streamline back- to front-office processes so advisors can answer questions proactively and spend more time on clients.",
    pains: [
      { title: "Never miss a beat on capital calls", body: "Every notice is captured, dated and surfaced with its due date so funding deadlines are visible." },
      { title: "Eliminate error-prone, manual workflows", body: "Replace re-keying with validated extraction and a quick human review." },
      { title: "Power downstream reporting", body: "Export structured CSV and JSON ready for your reporting platform." },
    ],
    dna: [
      { title: "Made for advisory workflows", body: "Document types and fields match what advisors handle every quarter." },
      { title: "Client-ready accuracy", body: "Warnings highlight anything that needs a second look before it reaches a client." },
      { title: "An extension of your operations team", body: "Automation for the routine, clear review queues for the exceptions." },
    ],
    faqs: [
      { q: "Can I send data to our reporting system?", a: "You can export CSV or JSON from any document or the whole portfolio. Direct integrations are not included today." },
      { q: "How do we get started?", a: "Create an account and upload a document. The free trial includes three extractions." },
    ] },
  { slug: "institutional-investors", name: "Institutional Investors", hero: "Command a large alts program without a large operations team.",
    sub: "Consistent extraction and review across high document volumes, with an audit trail of what was read and who reviewed it.",
    pains: [
      { title: "Consistency at volume", body: "One schema for every fund keeps data comparable across managers." },
      { title: "Cleaner, more reliable data sets", body: "Validation checks catch arithmetic and consistency issues before they propagate." },
      { title: "Evidence for every figure", body: "Each value links to its source file and review status." },
    ],
    dna: [
      { title: "Scales with your program", body: "Plans from 50 to 1,000 extractions per month." },
      { title: "Controlled by design", body: "Row-level security keeps data separated by account." },
      { title: "Transparent AI", body: "Confidence scores and deterministic checks, not black-box output." },
    ],
    faqs: [{ q: "Do you offer higher volumes?", a: "The Scale plan covers 1,000 extractions per month. For more, contact us to discuss your needs." }] },
  { slug: "family-offices", name: "Family Offices", hero: "Bring institutional-grade clarity to family capital.",
    sub: "A small team can keep complete, organized records for every private commitment without hiring for it.",
    pains: [
      { title: "One home for every document", body: "Capital calls, statements and K-1s in a single private vault." },
      { title: "Fewer spreadsheets", body: "Structured data replaces the hand-maintained tracker." },
      { title: "Calm tax season", body: "Tax forms are recognised and extracted alongside everything else." },
    ],
    dna: [
      { title: "Private by default", body: "Files are only readable by your account." },
      { title: "Right-sized", body: "Start free, upgrade only when volume grows." },
      { title: "Straightforward", body: "No implementation project. Upload and start." },
    ],
    faqs: [{ q: "Can multiple people use one account?", a: "Team seats are not available yet. Each account is a single user." }] },
  { slug: "capital-allocators", name: "Capital Allocators", hero: "Allocate with confidence in the numbers.",
    sub: "Consolidate manager reporting into comparable, reviewable data so allocation decisions rest on facts, not formatting.",
    pains: [
      { title: "Comparable across managers", body: "Every manager's document lands in the same fields." },
      { title: "Early warning on liquidity", body: "See calls and distributions by period." },
      { title: "Reconciliation built in", body: "Roll-forward checks flag numbers that don't tie." },
    ],
    dna: [
      { title: "Analyst time back", body: "Less transcription, more analysis." },
      { title: "Reviewable", body: "Every extraction has a human sign-off step." },
      { title: "Exportable", body: "Clean data goes straight to your models." },
    ],
    faqs: [{ q: "Is data shared between customers?", a: "No. Your documents and extractions are visible only to you." }] },
  { slug: "global-asset-servicers", name: "Global Asset Servicers", hero: "Process alternatives documents at servicing scale.",
    sub: "Automate the first pass on high-volume notices and statements, and focus specialists on exceptions.",
    pains: [
      { title: "Throughput without headcount", body: "Automated extraction handles routine documents." },
      { title: "Exception-first review", body: "Low-confidence and failed items are surfaced first." },
      { title: "Auditability", body: "Every extraction is recorded with its source and review state." },
    ],
    dna: [
      { title: "Deterministic checks", body: "Arithmetic done in code, not by the model." },
      { title: "Structured output", body: "Validated JSON against a fixed schema." },
      { title: "Controlled access", body: "Per-account isolation with row-level security." },
    ],
    faqs: [{ q: "Is there an API?", a: "Not publicly yet. Export is available from the application." }] },
];

export type Article = { slug: string; cat: string; title: string; excerpt: string; body: string[] };
export const ARTICLES: Article[] = [
  { slug: "ai-advantage-in-alternative-investments", cat: "Ebook", title: "The AI advantage in alternative investments",
    excerpt: "A practical framework for applying AI to private-fund documents, and where deterministic code should take over.",
    body: ["Alternative investments generate a steady stream of unstructured paperwork: capital calls, distribution notices, partner statements, quarterly letters. Each is formatted differently by each manager, which is exactly where traditional template-based tools break down.", "Modern language models read these documents flexibly, but reading is not the same as being right. A sound design separates the two jobs. The model extracts what is printed on the page into a fixed schema. Deterministic code then validates the result: does the roll-forward reconcile, does unfunded commitment exceed total commitment, is the confidence acceptable?", "The final layer is human review. When exceptions are surfaced first, reviewers spend their time on the 10% of documents that need judgment rather than rereading the 90% that don't."] },
  { slug: "capital-call-workflows", cat: "Checklists & Guides", title: "A checklist for capital call workflows",
    excerpt: "Eight controls that keep funding deadlines from slipping through the cracks.",
    body: ["Capital calls are time-sensitive and unforgiving. A reliable workflow starts with a single place where every notice lands and ends with a confirmed payment.", "Capture the due date, amount, fund and investor at the moment of receipt. Cross-check the amount against remaining unfunded commitment. Assign an owner. Record the review. Export the figures to whoever funds the call.", "Automation helps most at the first two steps, where re-keying is slowest and most error-prone."] },
  { slug: "integrations-and-the-ideal-tech-stack", cat: "Insights", title: "Integrations and the ideal alts tech stack",
    excerpt: "Why clean, structured exports matter more than any single integration.",
    body: ["Reporting systems differ, but they all want the same thing: consistent, typed data. If your extraction layer produces stable fields, you can feed almost any destination with a CSV or JSON file.", "That is why we start with strict schemas and portable exports rather than a long list of brittle point integrations."] },
  { slug: "operational-efficiency-and-transparency", cat: "Insights", title: "Operational efficiency and transparency",
    excerpt: "Efficiency without transparency just moves risk around. Here is how to get both.",
    body: ["Automation that cannot be audited is a liability. Every automated step should leave a trail: which file, which fields, what confidence, who reviewed.", "Transparency also builds trust with the people doing the review. When they can see why a warning was raised, they use the tool instead of working around it."] },
  { slug: "k-1-season-without-the-scramble", cat: "Guides", title: "K-1 season without the scramble",
    excerpt: "Treat tax forms as data from the day they arrive.",
    body: ["K-1s arrive late and in waves. Teams that treat them as data rather than files avoid the annual rush of manual entry.", "Classify on arrival, extract into a consistent structure, flag anything that does not tie, and hand your preparer a clean export."] },
  { slug: "why-structured-output-beats-chat", cat: "Product News", title: "Why structured output beats chat for finance",
    excerpt: "Free-form AI answers are hard to audit. Schemas are not.",
    body: ["A chat answer is fine for brainstorming and poor for bookkeeping. Financial workflows need typed fields, explicit nulls and validation.", "FundExtract constrains the model to a response schema, validates it again on our side, and rejects anything malformed. A failed extraction is reported as failed, never papered over."] },
];

export const HOME_BENEFITS = [
  { icon: "FolderInput", title: "Effortless document intake", body: "Drop in PDFs and scans and have them organized, stored privately and queued for extraction in one step." },
  { icon: "Lightbulb", title: "Uncover hidden detail", body: "Pull commitments, balances, dates and flows out of long documents so nothing buried on page six gets missed." },
  { icon: "Workflow", title: "Streamline complex workflows", body: "Clear statuses and review queues turn a messy inbox into an orderly process that tells you what needs attention." },
  { icon: "ShieldCheck", title: "Data peace of mind", body: "Schema validation and deterministic arithmetic checks flag figures that don't tie before you rely on them." },
  { icon: "Zap", title: "Supercharge productivity", body: "Replace hours of copy-and-paste with minutes of review, and put your team's time into analysis." },
  { icon: "Send", title: "Seamless data delivery", body: "Export structured CSV or JSON whenever you need it, shaped for the systems you already use." },
];
