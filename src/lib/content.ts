export const studio = {
  name: "MD Studio",
  url: "https://michaelstudio-dev.netlify.app",
  email: "welcome.michaeldev.studio@gmail.com",
};

export const concept = {
  bar: "Concept design by MD Studio. LogAI is not a real product.",
  barLink: "View MD Studio",
  heroNote: "Concept design · illustrative data only",
  pricingNote: "Illustrative pricing",
  dataNote: "Illustrative data",
};

export const nav = {
  links: [
    { label: "Features", href: "#features" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],
  cta: { label: "Start free trial", href: "#get-started" },
};

export const hero = {
  eyebrow: "01 / AI-POWERED LOGGING",
  titleLead: "Find the bug",
  titleTail: "before users do.",
  description:
    "LogAI reads your logs as they arrive, flags the behaviour that breaks the pattern and points to the likely cause. Your team spends less time searching and more time shipping.",
  primary: { label: "Start free trial", href: "#pricing" },
  secondary: { label: "See how it works", href: "#how-it-works" },
  demo: {
    streamLabel: "STREAM: api-gateway",
    clock: "T+00:04:12",
    healthy: [
      { level: "INFO", value: "1,284" },
      { level: "WARN", value: "12" },
      { level: "ERROR", value: "3" },
    ],
    broken: [
      { level: "INFO", value: "1,284" },
      { level: "WARN", value: "41" },
      { level: "ERROR", value: "63" },
    ],
    lines: [
      { time: "12:04:18", level: "INFO", text: "GET /v1/orders 200 · 42ms" },
      { time: "12:04:19", level: "INFO", text: "POST /v1/checkout 200 · 118ms" },
      { time: "12:04:21", level: "INFO", text: "batch synced · billing-api" },
      { time: "12:04:23", level: "INFO", text: "cache warm · 2,104 keys" },
    ],
    incident: [
      {
        time: "12:04:26",
        level: "WARN",
        text: "POST /v1/checkout 504 · timeout 3000ms",
      },
      {
        time: "12:04:27",
        level: "ERROR",
        text: "upstream TLS handshake failed · billing-api",
      },
      {
        time: "12:04:29",
        level: "ERROR",
        text: "certificate expired · billing-api:443",
      },
    ],
    breakLabel: "Break something",
    resetLabel: "Reset",
    hint: "B",
    chartLabel: "Errors per minute, illustrative",
    insight: {
      label: "AI insight",
      cause:
        "Likely cause: the billing-api certificate expired, so every checkout call fails its TLS handshake.",
      action: "Suggested action: renew the certificate, then watch the error rate fall.",
      meta: "Detected in 0.8s (illustrative)",
    },
    dataNote: "Illustrative data",
  },
};

export const worksWith = {
  label: "Designed to work with",
  items: ["Node.js", "Python", "Go", "Docker", "Kubernetes", "AWS"],
};

export const features = {
  number: "02 / FEATURES",
  title: "Four instruments.",
  titleTail: "One clear next step.",
  description:
    "A wall of log lines is not information. These four tools turn it into a decision you can act on.",
  replay: {
    title: "Incident replay",
    description:
      "Scrub the timeline and watch the lines, the counters and the error rate move together.",
    fieldLabel: "Replay window",
    sliderLabel: "Incident timeline",
    frames: [
      { time: "12:04:02", value: 6, level: "INFO", text: "GET /v1/orders 200 · 38ms" },
      { time: "12:04:09", value: 4, level: "INFO", text: "POST /v1/checkout 200 · 96ms" },
      { time: "12:04:16", value: 5, level: "INFO", text: "cache warm · 2,104 keys" },
      { time: "12:04:23", value: 12, level: "WARN", text: "checkout p95 above baseline" },
      { time: "12:04:29", value: 38, level: "WARN", text: "upstream timeout · billing-api" },
      { time: "12:04:34", value: 71, level: "ERROR", text: "TLS handshake failed · billing-api" },
      { time: "12:04:39", value: 88, level: "ERROR", text: "certificate expired · billing-api:443" },
      { time: "12:04:45", value: 46, level: "WARN", text: "retry budget exhausted · checkout" },
      { time: "12:04:52", value: 18, level: "WARN", text: "certificate renewed" },
      { time: "12:04:59", value: 7, level: "INFO", text: "POST /v1/checkout 200 · 104ms" },
    ],
  },
  alert: {
    title: "Anomaly alerts",
    description:
      "Alerts fire when the pattern breaks, not on a threshold you have to tune.",
    stateOn: "Watching baseline",
    stateOff: "Paused",
    toggleLabel: "Toggle anomaly alerts",
    event: "Error rate above baseline",
    source: "checkout-api · anomaly",
  },
  search: {
    title: "Natural language search",
    description: "Ask for logs in plain English. LogAI returns the matching lines.",
    query: "failed logins from Germany last Tuesday",
    results: [
      "09:14 auth · failed login · Berlin",
      "09:12 auth · failed login · Hamburg",
      "09:09 auth · failed login · Munich",
    ],
  },
  trace: {
    title: "Trace to the line of code",
    description:
      "Every trace ends on the frame that broke, so you start reading at the right place.",
    code: [
      "TypeError: cannot read 'invoice' of undefined",
      "at resolveInvoice (billing.ts:84:19)",
      "at chargeCustomer (billing.ts:131:7)",
      "at async /workers/charge.ts:22",
    ],
    highlight: 2,
    note: "root cause · billing.ts:131",
  },
};

export const story = {
  number: "03 / HOW IT WORKS",
  title: "Ingest. Detect. Explain.",
  description:
    "No schema to plan and no pipeline to maintain. Point LogAI at your output and read the answer.",
  snippet: "npm install @logai/agent",
  snippetNote: "Illustrative package",
  steps: [
    {
      number: "01",
      title: "Ingest",
      description:
        "Install the agent in your service. It picks up the log stream you already write, in the format you already use.",
      note: "stream: ready · 4 services",
    },
    {
      number: "02",
      title: "Detect",
      description:
        "LogAI learns what normal looks like, then marks the lines that break the pattern while the request is still running.",
      note: "baseline: learned · 6 days",
    },
    {
      number: "03",
      title: "Explain",
      description:
        "You get the likely cause, one suggested action and an alert where your team already works. Not a wall of lines.",
      note: "cause: 1 · confidence: likely",
    },
  ],
  stageLabels: ["Stream", "Anomaly", "Explanation"],
  streamLines: [
    { level: "INFO", text: "GET /v1/orders 200 · 38ms" },
    { level: "INFO", text: "POST /v1/checkout 200 · 96ms" },
    { level: "INFO", text: "cache warm · 2,104 keys" },
    { level: "WARN", text: "checkout p95 above baseline" },
    { level: "INFO", text: "batch synced · billing-api" },
    { level: "INFO", text: "GET /v1/orders 200 · 41ms" },
  ],
  explain: {
    label: "Likely cause",
    cause:
      "The billing-api certificate expired at 12:04:26. Every checkout call now fails its TLS handshake, which pushes the error rate up across checkout.",
    action: "Renew the certificate and redeploy billing-api.",
    evidence: "billing-api:443 · certificate expired",
    meta: "Detected in 0.8s (illustrative)",
  },
};

export const pricing = {
  number: "04 / PRICING",
  title: "Pay for the logs",
  titleTail: "you actually read.",
  description:
    "Start free. Move up when your team needs longer retention and predictive alerts.",
  plans: [
    {
      name: "Starter",
      price: "Free",
      priceNote: "forever",
      description: "For side projects and first experiments.",
      features: ["5 GB monthly ingestion", "3 day retention", "Basic AI insights"],
      action: "Choose Starter",
      featured: false,
    },
    {
      name: "Pro",
      price: "$49",
      priceNote: "per month",
      description: "For teams that ship every day.",
      features: [
        "500 GB monthly ingestion",
        "30 day retention",
        "Predictive alerts",
        "Natural language search",
      ],
      action: "Choose Pro",
      featured: true,
      badge: "Most popular",
    },
    {
      name: "Enterprise",
      price: "Custom",
      priceNote: "per contract",
      description: "For platforms with strict requirements.",
      features: ["Unlimited ingestion", "Long retention", "Dedicated support", "SSO"],
      action: "Choose Enterprise",
      featured: false,
    },
  ],
};

export const faq = {
  number: "05 / FAQ",
  title: "Questions, answered.",
  items: [
    {
      question: "What is LogAI?",
      answer:
        "LogAI is a logging and observability tool. It reads logs as they arrive, flags unusual behaviour, points to the likely root cause, sends alerts and lets you search logs in plain English.",
    },
    {
      question: "How does it find root causes?",
      answer:
        "It groups related events across services, compares them with the learned baseline and highlights the code path where the behaviour first changed. The result is a likely cause and a suggested action, not a certain one.",
    },
    {
      question: "Which languages does it support?",
      answer:
        "The concept is designed for Node.js, Python and Go services, and for containers on Docker, Kubernetes and AWS. Any service that writes structured logs can feed it.",
    },
    {
      question: "How is pricing calculated?",
      answer:
        "On ingest volume and retention. Each plan includes a monthly volume and a retention window. The prices on this page are illustrative.",
    },
    {
      question: "Is this a real product?",
      answer:
        "No. LogAI is a concept design by MD Studio, built to show front-end work. There is no product, no account and no data behind these screens.",
    },
  ],
};

export const finalCta = {
  number: "06 / START",
  title: "Spend less time reading logs.",
  description: "Point LogAI at your output and let it read the noise for you.",
  primary: { label: "Start free trial", href: "#pricing" },
  secondary: { label: "See how it works", href: "#how-it-works" },
  note: "This is a concept design by MD Studio. Want a site like this for your product?",
};

export const footer = {
  tagline: "AI-powered logging and observability for developers.",
  links: nav.links,
  note: "Concept design by MD Studio",
};
