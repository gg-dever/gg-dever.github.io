// All site copy lives here, carried over word for word from the previous index.html.

export const profile = {
  name: 'Gage P Gaubert',
  brand: 'Gage Gaubert',
  brandSub: 'Data & AI Automation',
  subtitle: 'Data & AI Automation Engineer · MS-AI Student · Open to Internships',
  description:
    'Data and AI automation engineer: Python automations, API integrations, data pipelines and AI agents (Claude Code/MCP) connected to the tools a business already uses. MS in Artificial Intelligence student at CU Boulder, open to internships and junior roles.',
  photo: 'assets/profile-1280.jpg',
  email: 'gagedever@gmail.com',
  linkedin: 'https://www.linkedin.com/in/gage-gaubert-data/',
  github: 'https://github.com/gg-dever',
};

export const about: string[] = [
  "I'm a data and AI automation engineer with about four years of hands-on development experience, mostly in Python. Most of my recent work is automation: connecting APIs, building data pipelines, wiring AI agents into everyday tools, and building small, well-documented systems that take routine work off people's plates.",
  'At the Wildwood Foundation (November 2025 to December 2026) I started as a data science intern and then worked as Research Analyst & Systems Manager. I analyzed regional housing, property and tax-roll data, and built Python automations that turned voice notes into draft letters, task lists and a printed daily brief: at least 57 letters from June 2026, each reviewed by a person, and a daily brief printed every day from July to December 2026.',
  "At More Streams (March to December 2026) I was a contract software engineer on the team, contributing to a campaign platform on Cloudflare Workers and moving the company's automations off no-code tools onto infrastructure it owns. My contract ended once that work was done.",
  "I care about documentation and version control at every stage, so systems are easy to troubleshoot and extend, whether a person or an AI assistant maintains them. I'm currently a student in the University of Colorado Boulder's online MS in Artificial Intelligence (Probability Foundations; Markov Chains and Monte Carlo Methods), and I'm open to internships and junior roles.",
];

export const stack: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Python', 'SQL', 'JavaScript'] },
  { group: 'Cloud & DevOps', items: ['AWS', 'GCP', 'Terraform', 'Cloudflare Workers'] },
  { group: 'Data & ML', items: ['Pandas', 'NumPy', 'Scikit-Learn', 'TensorFlow', 'PyTorch'] },
  { group: 'Development', items: ['React', 'Next.js', 'REST APIs', 'Claude Code'] },
];

export type Job = { role: string; company: string; dates: string; points: string[] };
export const experience: Job[] = [
  {
    role: 'Software Engineer (Contract)',
    company: 'More Streams',
    dates: 'March 2026 – December 2026',
    points: [
      'Contributed to a full-stack campaign platform (React, Cloudflare Workers monorepo) for a company running campaigns for 50+ music artists, replacing no-code tools',
      "Moved the company's automations off Zapier and Make onto infrastructure it owns; contract ended once that work was done",
      "Helped integrate 5 Claude Code plugins for sales, SOPs, fulfillment and an internal assistant; managed the team's Claude setup and API key rotation",
      'Contributed to a serverless REST API and relational database on Cloudflare with Stripe, Spotify, Notion and Pipedrive integrations',
    ],
  },
  {
    role: 'Research Analyst & Systems Manager',
    company: 'Wildwood Foundation',
    dates: 'Nov 2025 – Dec 2026',
    points: [
      'Research Analyst & Systems Manager from Jan 2026; Data Science Intern Nov – Dec 2025',
      'Analyzed regional housing, property and tax-roll data for development strategy reports',
      'Built Python automations that turned voice notes into draft letters, task lists and a printed daily brief (Microsoft Graph); at least 57 letters from June 2026, each reviewed by a person, and a daily brief printed every day from July to December 2026',
      'Built a safe message channel between AI assistants on two office computers, with rule-based triage and human hand-off',
    ],
  },
  {
    role: 'Production Coordinator',
    company: 'Petty Cash Inc.',
    dates: 'April 2023 – February 2026',
    points: [
      'Managed end-to-end production of commercials, magazine editions, and promotional content',
      'Coordinated communication between all parties with on-set authority',
      'Solved complex issues under tight time constraints',
    ],
  },
];

export type Link = { label: string; href: string; primary?: boolean };
export type Card = {
  title: string;
  meta: string;
  body: string;
  points?: string[];
  tags: string[];
  links?: Link[];
  image?: string;
};

export const casesIntro = 'One-page write-ups of real work, without client names, data or internal screenshots.';
export const cases: Card[] = [
  {
    title: "Moving a company's automations onto infrastructure it owns",
    meta: 'More Streams',
    body: 'Replaced no-code tools (Zapier and Make) with a campaign platform and API the company owns, on Cloudflare Workers.',
    tags: ['Cloudflare Workers', 'React', 'REST API', 'Claude Code'],
    image: 'assets/case-more-streams.png',
    links: [{ label: 'Read case study', href: 'case-more-streams.html', primary: true }],
  },
  {
    title: 'Automating correspondence and scheduling for a private foundation',
    meta: 'Wildwood Foundation',
    body: 'Voice-note requests turned into draft letters, task lists and printed daily briefs, with a person reviewing every letter before it goes out.',
    tags: ['Python', 'Microsoft Graph', 'Claude', 'Automation'],
    image: 'assets/case-wildwood-foundation.png',
    links: [{ label: 'Read case study', href: 'case-wildwood-foundation.html', primary: true }],
  },
  {
    title: 'A safe, low-cost message channel between AI agents on two computers',
    meta: 'Personal design, open source',
    body: 'File-based mailbox between two computers: rule-based triage, a read-only model, human hand-off and hop limits. Includes a test suite.',
    tags: ['Python', 'launchd', 'Claude Code', 'Testing'],
    image: 'assets/case-agent-mailbox.png',
    links: [
      { label: 'Read case study', href: 'case-agent-mailbox.html', primary: true },
      { label: 'View code on GitHub', href: 'https://github.com/gg-dever/agent-mailbox' },
    ],
  },
  {
    title: 'Testing an open-source computer-use agent against prompt injection',
    meta: 'Independent evaluation, NVIDIA NOCA',
    body: "Scam checks and prompt-injection tests on NVIDIA's open-source computer-use agent across two models, with two bug reports to the project.",
    tags: ['AI Agents', 'Prompt Injection', 'Python', 'Open Source'],
    image: 'assets/case-noca.png',
    links: [
      { label: 'Read case study', href: 'case-noca.html', primary: true },
      { label: 'View bug report on GitHub', href: 'https://github.com/NVIDIA/NOCA/issues/125' },
    ],
  },
];

export const projectsTitle = 'Earlier Projects (Le Wagon bootcamp)';
export const projects: Card[] = [
  {
    title: 'Telco Customer Churn Analysis',
    meta: 'Public telecom dataset',
    body: 'End-to-end data analysis project identifying customer churn drivers and constructing risk segmentation framework',
    points: [
      'Analyzed 7,043 customer records using Python, Pandas, and Scikit-learn',
      'Estimated the revenue tied to at-risk customers in the dataset',
      'Delivered actionable retention strategies based on cohort analysis',
    ],
    tags: ['Python', 'Pandas', 'Scikit-Learn', 'Predictive Modeling'],
  },
  {
    title: 'Co-Keeper',
    meta: 'Ledger Account Categorization · rebuilt Dec 2026',
    body: 'ML model that assigns business transactions to general-ledger accounts. Started as a team capstone, then audited and rebuilt from scratch with an honest, year-based evaluation and synthetic data anyone can check',
    points: [
      '80.3% on an unseen year (2025, synthetic) against 59.7% for a vendor lookup; random splits would have said 84.8%',
      'On the original private ledger: 91.3% on 2025 against 87.0% for plain Naive Bayes, while keeping about 55% of rows safe to auto-post',
      'Accuracy study run three times independently and cross-reviewed; the final model choice is documented as made after seeing results',
    ],
    tags: ['Python', 'Naive Bayes', 'Model Evaluation', 'React', 'TypeScript'],
    links: [
      { label: 'Explore the explainer (try the model)', href: 'https://gg-dever.github.io/co-keeper-rebuild/', primary: true },
      { label: 'View code on GitHub', href: 'https://github.com/gg-dever/co-keeper-rebuild' },
    ],
  },
  {
    title: 'Portfolio Risk Dashboard',
    meta: 'Lending Risk Intelligence',
    body: 'A Lending Risk Dashboard made from and in-depth data analysis with clean and segmented LendingClub loan data. It estimates expected portfolio loss by cohort and predicts interest rates with a tuned ML model. It contains delivered outputs in a deployable static dashboard with executive KPIs and drill-down risk views.',
    points: [
      'Built on clean and segmented LendingClub loan data',
      'Estimates expected portfolio loss by cohort and predicts interest rates',
      'Deployable static dashboard with executive KPIs and drill-down risk views',
    ],
    tags: ['Risk Modeling', 'Dashboard', 'Lending Analytics', 'ML'],
    links: [{ label: 'View Live Dashboard', href: 'https://lending-risk-intelligence.onrender.com/dashboard/index.html', primary: true }],
  },
  {
    title: 'Cloud Cost Guardian',
    meta: 'AWS Spend Monitoring',
    body: 'Cloud infrastructure project monitoring and predicting AWS spending patterns to prevent unnecessary charges',
    points: [
      'Engineered monitoring system using AWS native forecaster',
      'Utilized Amazon SNS for email alerts on incoming charges',
      'Sends an alert before spending passes a set budget',
    ],
    tags: ['AWS', 'SNS', 'Cost Optimization', 'Automation'],
  },
];

export const philosophy: { title: string; body: string }[] = [
  {
    title: 'Programmatic-First Analysis',
    body: 'I treat programmatic analysis as a required first layer, not a fallback. During Co-Keeper, my transaction-categorization project, I learned that reaching for complex models before interrogating the data itself is a sequencing problem. It also taught me to test honestly: a random split said 91%, but training on past years and testing on the next one gave 73% to 86%, which is the number I report.',
  },
  {
    title: 'Human-Readable Infrastructure',
    body: "I build systems that team members can read and understand. Every action is logged, every state transition documented, every error traceable. This isn't just good practice: it's how you build sustainable systems that scale beyond one person.",
  },
  {
    title: 'Autonomous Orchestration',
    body: 'Speed comes from deep experience with orchestration patterns, not learning APIs. I structure work so another engineer can pick up the codebase from detailed logs and documentation. At More Streams I helped integrate 5 Claude Code plugins and kept the setup documented so others could maintain it.',
  },
];

export const education: { title: string; where: string; when: string }[] = [
  { title: 'BCS Tech 10 Accredited Data Science & Machine Learning Bootcamp', where: 'Le Wagon, London, UK', when: '2025' },
  { title: 'AWS Solutions Architect & DevOps Courses', where: 'Udemy', when: 'Completed Training' },
];

export const codecademy: { type: string; title: string }[] = [
  { type: 'Skill Path', title: 'Master Statistics with Python' },
  { type: 'Course', title: 'Learn Data Analysis with Pandas' },
  { type: 'Course', title: 'Learn Advanced Python 3' },
  { type: 'Course', title: 'Learn Intermediate Python 3' },
  { type: 'Course', title: 'Learn Python 3' },
];

export const contactSubtitle = 'Open to internships, junior roles and freelance projects';

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'case-studies', label: 'Cases' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];
