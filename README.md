# Duncan Wood

Software engineer with a background in writing and rhetoric — I turn ambiguous, high-stakes problems into reliable software and communicate the thinking behind it. I'm especially drawn to work that widens access and supports mental health.

- **Email:** [duncanwoodpro@gmail.com](mailto:duncanwoodpro@gmail.com)
- **Website:** [duncanwoodpro.netlify.app](https://duncanwoodpro.netlify.app/)
- **LinkedIn:** [linkedin.com/in/duncanwoodpro](https://www.linkedin.com/in/duncanwoodpro/)
- **GitHub:** [github.com/Duncan-Wood](https://github.com/Duncan-Wood)

## Experience

### Web Developer — ASRC Federal (Oct 2026 – Present)
- Web developer on ASRC Federal's web team supporting NASA's Space Communications and Navigation (SCaN) program.
- Build and maintain web applications across the front end, back end and database layers, using ColdFusion, JavaScript, HTML and SQL.

### Software Engineer — EcoMap Technologies (Apr 2025 – Jul 2026)
- Became the sole engineer maintaining a 70+ customer white-labeled platform, owning the full cycle from triage to weekly deploys while keeping customer escalations low.
- Built the Business Formation & Survival State Scorecard report module end to end and co-built the Population module on a Ruby on Rails platform, backed by BigQuery models and automated monthly refreshes.
- Generalized a colleague's single-report LLM summarization service into a shared system the whole report suite uses, then integrated three more report modules onto it.
- Traced a sudden doubling of the search bill to bot traffic with log-analysis tooling I built, stopped those requests at the source, then followed up with CAPTCHA, rate limiting and index pruning that brought monthly costs back to baseline.
- Built a dry-run-by-default export, verify, delete and confirm-empty pipeline for search records, and used it to decommission about 50 customer environments as customers moved off the legacy platform.

### Jr. Full Stack Engineer — EcoMap Technologies (Oct 2023 – Apr 2025)
- Built Update Detector from an empty repo as lead developer: an internal Next.js and Supabase tool the data team uses to accept or reject proposed changes to asset data before they go live.
- Developed features and weekly deployments for a multi-tenant white-label platform built in Bubble, supported by Firebase, GCP and Algolia.
- Improved the Algolia indexing pipeline, asset sync logic and email infrastructure (Postmark).

### Contract Full-Stack Developer — Mighty Crow (Jan 2025 – Nov 2025)
- Designed a rule-based housing-compliance engine that automates real-time certification state cascades across regulatory registries, using Xano database triggers and functions on the backend, fired by actions in the WeWeb frontend.
- Shipped a HIPAA-compliant document-conversion service on Google Cloud Run that replaced an expensive commercial tool, with a full automated test suite.

## Projects

### Professional
- **Update Detector** — an internal tool EcoMap's data team uses to review proposed changes to asset data, accepting or rejecting each suggested update before it goes live. Built from an empty repo as lead developer. _Next.js · TypeScript · Supabase_
- **AI Report Summaries** — a shared system that turns report data into plain-language narrative summaries with a structured LLM schema. A colleague built it for one report; I generalized it so the whole report suite could use it and integrated three more report modules onto it. _Ruby on Rails · LLM_
- **HIPAA Document-Conversion Service** — a HIPAA-compliant microservice that converts documents on demand, replacing an expensive commercial tool, with full unit, integration, and performance tests. _Python · Flask · Google Cloud Run_

### Personal
- **Kickball Field View** — a free lineup page for kickball teams: the captain keeps the lineup in a Google Sheet, and players open one link to see positions by inning, the kicking order and season totals. _JavaScript · Cloudflare Workers · Google Sheets API · OAuth_ — [live](https://duncan-wood.github.io/kickball/) · [GitHub](https://github.com/Duncan-Wood/kickball)
- **Melee Power Rankings** — power rankings for Super Smash Bros. Melee series, built from every set on start.gg. _React · Vite · Glicko-2_ — [live](https://duncan-wood.github.io/melee-pr/) · [GitHub](https://github.com/Duncan-Wood/melee-pr)
- **Hemingway Search Engine** — similarity search over a text corpus using a Word2Vec model and NumPy. _React · Flask · Word2Vec · NumPy_ — [GitHub](https://github.com/Duncan-Wood/Hemingway-Search-Engine)
- **Coping Corner** — a full-stack app for people managing mental health, with auth, resource sharing, and community. _React · PostgreSQL_ — [GitHub](https://github.com/Duncan-Wood/Coping-Corner-Frontend)
- **ThriveTracker** — time-tracking and progress monitoring to support addiction recovery. _React · Django · Tailwind_ — [GitHub](https://github.com/Duncan-Wood/ThriveTracker-Frontend)

## Skills

- **Languages:** JavaScript, TypeScript, Python, Ruby, SQL, ColdFusion, HTML & CSS
- **Frameworks & Libraries:** Ruby on Rails, React, Next.js, jQuery, Node.js, Flask, FastAPI, Tailwind CSS
- **Data & Cloud:** PostgreSQL, Supabase, BigQuery, Google Cloud Platform, Docker
- **AI & LLM:** LLM integration, retrieval-augmented generation, vector embeddings, structured output
- **Practices:** Sentry, testing, CI/CD

## Education

- **Software Engineering Immersive** — General Assembly (2023)
- **B.A., Writing & Rhetoric** — University of Central Florida (2020)

---

This repository is a React + Vite + Tailwind CSS site, plus **Connected**, a Phaser 4 + TypeScript game served at `/game` that tells the same story as this CV, the other way round.