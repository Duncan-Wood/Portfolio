export const SITE_URL = "https://duncanwoodpro.netlify.app";

export const PERSON = {
  name: "Duncan Wood",
  jobTitle: "Software Engineer",
  location: "Washington, D.C. area",
  email: "duncanwoodpro@gmail.com",
  summary:
    "Software engineer with a background in writing and rhetoric — I turn ambiguous, high-stakes problems into reliable software and communicate the thinking behind it. I'm especially drawn to work that widens access and supports mental health.",
  profiles: [
    "https://www.linkedin.com/in/duncanwoodpro/",
    "https://github.com/Duncan-Wood",
  ],
  education: [
    { credential: "Software Engineering Immersive", school: "General Assembly", year: "2023" },
    { credential: "B.A., Writing & Rhetoric", school: "University of Central Florida", year: "2020" },
  ],
};

export const PAGES = [{ path: "/", changefreq: "monthly", priority: "1.0" }];

export const experienceData = [
  {
    role: "Web Developer",
    company: "ASRC Federal",
    start: "2026-10",
    bullets: [
      "Web developer on ASRC Federal's web team supporting NASA's Space Communications and Navigation (SCaN) program.",
      "Build and maintain web applications across the front end, back end and database layers, using ColdFusion, JavaScript, HTML and SQL.",
    ],
  },
  {
    role: "Software Engineer",
    company: "EcoMap Technologies",
    start: "2025-04",
    end: "2026-07",
    bullets: [
      "Became the sole engineer maintaining a 70+ customer white-labeled platform, owning the full cycle from triage to weekly deploys while keeping customer escalations low.",
      "Built the Business Formation & Survival State Scorecard report module end to end and co-built the Population module on a Ruby on Rails platform, backed by BigQuery models and automated monthly refreshes.",
      "Generalized a colleague's single-report LLM summarization service into a shared system the whole report suite uses, then integrated three more report modules onto it.",
      "Traced a sudden doubling of the search bill to bot traffic with log-analysis tooling I built, stopped those requests at the source, then followed up with CAPTCHA, rate limiting and index pruning that brought monthly costs back to baseline.",
      "Built a dry-run-by-default export, verify, delete and confirm-empty pipeline for search records, and used it to decommission about 50 customer environments as customers moved off the legacy platform.",
    ],
  },
  {
    role: "Jr. Full Stack Engineer",
    company: "EcoMap Technologies",
    start: "2023-10",
    end: "2025-04",
    bullets: [
      "Built Update Detector from an empty repo as lead developer: an internal Next.js and Supabase tool the data team uses to accept or reject proposed changes to asset data before they go live.",
      "Developed features and weekly deployments for a multi-tenant white-label platform built in Bubble, supported by Firebase, GCP and Algolia.",
      "Improved the Algolia indexing pipeline, asset sync logic and email infrastructure (Postmark).",
    ],
  },
  {
    role: "Contract Full-Stack Developer",
    company: "Mighty Crow",
    start: "2025-01",
    end: "2025-11",
    bullets: [
      "Designed a rule-based compliance engine that automates real-time housing-certification state cascades across regulatory registries, using Xano database triggers and functions on the backend, fired by actions in the WeWeb frontend.",
      "Independently designed and shipped a HIPAA-compliant Python/Flask document-conversion service on Google Cloud Run — replacing an expensive commercial alternative — with a full unit, integration, and performance test suite.",
    ],
  },
];

export const professionalProjects = [
  {
    name: "Update Detector",
    tech: "Next.js | TypeScript | Supabase",
    description:
      "A tool EcoMap's data team uses to review proposed changes to asset data — editing, accepting, or rejecting each suggested update before it goes live, with reviewed updates archived and the original values preserved. Built from an empty repo as lead developer. (Internal tool.)",
  },
  {
    name: "AI Report Summaries",
    tech: "Ruby on Rails | LLM | Structured Output",
    description:
      "A shared system that turns report data into plain-language narrative summaries using a structured LLM schema. A colleague built it for one report; I generalized it so the whole report suite could use it and integrated three more report modules onto it.",
  },
  {
    name: "HIPAA Document-Conversion Service",
    tech: "Python | Flask | Google Cloud Run",
    description:
      "A HIPAA-compliant microservice that converts documents on demand, replacing an expensive commercial tool, with a full automated unit, integration, and performance test suite.",
  },
];

export const personalProjects = [
  {
    name: "Kickball Field View",
    tech: "JavaScript | Cloudflare Workers | Google Sheets API | OAuth",
    description:
      "A free lineup page for kickball teams. The captain keeps the lineup in their own Google Sheet, and players open one link on their phone to see who plays where each inning, the kicking order and season totals. No accounts or installs needed.",
    live: "https://duncan-wood.github.io/kickball/",
    github: "https://github.com/Duncan-Wood/kickball",
  },
  {
    name: "Melee Power Rankings",
    tech: "React | Vite | Glicko-2",
    description:
      "Power rankings for Super Smash Bros. Melee series, built from every set on start.gg, with player pages, head-to-head records with win odds, upset highlights and a top-20 countdown reveal.",
    live: "https://duncan-wood.github.io/melee-pr/",
    github: "https://github.com/Duncan-Wood/melee-pr",
  },
  {
    name: "Hemingway Search Engine",
    tech: "React | Flask | Word2Vec | NumPy",
    description:
      "A search engine that uses a Word2Vec model and NumPy to calculate the similarity between a user's query and the text in the corpus. If no exact results are found, it returns at least three of the closest matches.",
    github: "https://github.com/Duncan-Wood/Hemingway-Search-Engine",
  },
  {
    name: "Coping Corner",
    tech: "React | PostgreSQL | Material Theme Builder",
    description:
      "A full-stack web application for people struggling with mental health, providing user authentication, resource creation and sharing, and community building.",
    github: "https://github.com/Duncan-Wood/Coping-Corner-Frontend",
  },
  {
    name: "ThriveTracker",
    tech: "React | Django | Tailwind",
    description:
      "A full-stack application with time-tracking and progress-monitoring features to support individuals in their addiction-recovery journey.",
    github: "https://github.com/Duncan-Wood/ThriveTracker-Frontend",
  },
];

export const skillGroups = [
  {
    label: "Languages",
    skills: [
      { name: "JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
      { name: "TypeScript", url: "https://www.typescriptlang.org/" },
      { name: "Python", url: "https://www.python.org/" },
      { name: "Ruby", url: "https://www.ruby-lang.org/" },
      { name: "SQL" },
      { name: "ColdFusion", url: "https://www.adobe.com/products/coldfusion-family.html" },
      { name: "HTML & CSS", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
    ],
  },
  {
    label: "Frameworks & Libraries",
    skills: [
      { name: "Ruby on Rails", url: "https://rubyonrails.org/" },
      { name: "React", url: "https://react.dev/" },
      { name: "Next.js", url: "https://nextjs.org/" },
      { name: "jQuery", url: "https://jquery.com/" },
      { name: "Node.js", url: "https://nodejs.org/" },
      { name: "Flask", url: "https://flask.palletsprojects.com/" },
      { name: "FastAPI", url: "https://fastapi.tiangolo.com/" },
      { name: "Tailwind CSS", url: "https://tailwindcss.com/" },
    ],
  },
  {
    label: "Data & Cloud",
    skills: [
      { name: "PostgreSQL", url: "https://www.postgresql.org/" },
      { name: "Supabase", url: "https://supabase.com/" },
      { name: "BigQuery", url: "https://cloud.google.com/bigquery" },
      { name: "Google Cloud Platform", url: "https://cloud.google.com/" },
      { name: "Docker", url: "https://www.docker.com/" },
    ],
  },
  {
    label: "AI & LLM",
    skills: [
      { name: "LLM Integration" },
      { name: "Retrieval-Augmented Generation" },
      { name: "Vector Embeddings" },
      { name: "Structured Output" },
    ],
  },
  {
    label: "Practices",
    skills: [
      { name: "Sentry", url: "https://sentry.io/" },
      { name: "Testing" },
      { name: "CI/CD" },
    ],
  },
];
