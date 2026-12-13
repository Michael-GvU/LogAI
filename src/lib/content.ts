export const studio = {
  name: "MD Studio",
  url: "https://michaelstudio-dev.netlify.app",
  email: "welcome.michaeldev.studio@gmail.com",
};

export const concept = {
  bar: "Concept design by MD Studio. LogAI is not a real product.",
  barLink: "View MD Studio",
  heroNote: "Concept design. Illustrative data only.",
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
  cta: { label: "Start free trial", href: "#pricing" },
};

export const hero = {
  eyebrow: "AI-POWERED LOGGING",
  title: "Find the bug before your users do.",
  description:
    "LogAI reads your logs as they arrive, flags unusual behaviour and points to the likely cause, so your team spends less time searching and more time shipping.",
  primary: { label: "Start free trial", href: "#pricing" },
  secondary: { label: "See how it works", href: "#how-it-works" },
  terminal: {
    title: "api-gateway · live",
    lines: [
      { level: "INFO", time: "12:04:18", text: "GET /v1/orders 200 · 42ms" },
      { level: "SYNC", time: "12:04:19", text: "batch synced · billing-api" },
      { level: "INFO", time: "12:04:21", text: "POST /v1/checkout 200 · 118ms" },
      { level: "WARN", time: "12:04:24", text: "POST /v1/checkout 504 · timeout 3000ms" },
    ],
    insightLabel: "AI insight",
    cause:
      "Likely cause: connection timeouts started after the upstream certificate expired.",
    action: "Suggested action: renew the certificate.",
  },
};

export const worksWith = {
  label: "Designed to work with",
  items: ["Node.js", "Python", "Go", "Docker", "Kubernetes", "AWS"],
};

export const features = {
  eyebrow: "FEATURES",
  title: "Less searching. More signal.",
  description:
    "Four small tools that turn a wall of log lines into a clear next step.",
  items: [
    {
      visual: "chart",
      title: "Predictive error detection",
      description:
        "LogAI learns what normal looks like, then shows the spike before it becomes an incident.",
    },
    {
      visual: "trace",
      title: "Automated root cause",
      description:
        "Each trace ends with the likely cause and one line of code to start from.",
    },
    {
      visual: "alert",
      title: "Real-time anomaly alerts",
      description:
        "Alerts fire when the pattern breaks, not on a threshold you have to tune.",
    },
    {
      visual: "search",
      title: "Natural language search",
      description:
        "Ask for logs in plain English. LogAI returns the matching lines.",
    },
  ] as const,
};

export const howItWorks = {
  eyebrow: "HOW IT WORKS",
  title: "From logs to a fix, in three steps.",
  description:
    "No schema to plan and no pipeline to maintain. Point LogAI at your output and read the answer.",
  snippet: "npm install @logai/agent",
  snippetNote: "Illustrative package",
  steps: [
    {
      number: "01",
      title: "Connect",
      description:
        "Install the agent in your service. It picks up the log stream you already write.",
    },
    {
      number: "02",
      title: "Analyze",
      description:
        "LogAI reads each line, learns the baseline and groups events that belong together.",
    },
    {
      number: "03",
      title: "Act",
      description:
        "Get the likely cause, a suggested action and an alert where your team already works.",
    },
  ],
};

export const pricing = {
  eyebrow: "PRICING",
  title: "Pay for the logs you read.",
  description:
    "Start free. Move up when your team needs longer retention and predictive alerts.",
  cta: { label: "Start free trial", href: "#get-started" },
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
      features: [
        "Unlimited ingestion",
        "Long retention",
        "Dedicated support",
        "SSO",
      ],
      action: "Choose Enterprise",
      featured: false,
    },
  ],
};

export const faq = {
  eyebrow: "FAQ",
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
  title: "Spend less time reading logs.",
  description:
    "Point LogAI at your output and let it read the noise for you.",
  primary: { label: "Start free trial", href: "#pricing" },
  secondary: { label: "See how it works", href: "#how-it-works" },
  note: "This is a concept design by MD Studio. Want a site like this for your product?",
};

export const footer = {
  tagline: "AI-powered logging and observability for developers.",
  links: nav.links,
  note: "Concept design by MD Studio",
};
