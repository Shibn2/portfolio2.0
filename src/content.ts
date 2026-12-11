import accenture from "./assets/images/accenture.webp";
import sapient from "./assets/images/sapient.jpg";
import agoda from "./assets/images/agoda.webp";
import dataflow from "./assets/images/dataflowgroup_logo.png";

// Source: Shibinlal_Resume_Staff Frontend_DEC2026.docx

export type BarItem = { label: string; percentage: number };

export type Experience = {
  title: string;
  subTitle: string;
  image: string;
  /** Tech focus for the role. Percentages should add up to 100. */
  barChartContentList: BarItem[];
  /** How time was split across responsibilities. Percentages should add up to 100. */
  optionalBarItems: BarItem[];
  /** One paragraph per entry. The first entry is the role line. */
  exp: string[];
};

export const profile = {
  name: "Shibinlal I",
  role: "Senior / Staff Frontend Engineer",
  location: "Bengaluru, Karnataka, India",
  summary:
    "Staff-level frontend engineer with 11+ years designing frontend platforms used across teams: design systems, headless CMS frameworks and Backend-for-Frontend layers. I built core design-system components at Goldman Sachs adopted by 2 teams, led performance work that improved LCP ~40% for a US sporting-goods retailer, and co-led the re-architecture of a Next.js/AWS BFF serving 1M+ applicants. I set technical direction through design docs and architecture reviews, mentor engineers on module design, and build internal tools that remove repeated work.",
};

export const keyAchievements = [
  {
    metric: "~35%",
    label: "lower p95 latency",
    detail: "Co-led the re-architecture of a BFF serving 1M+ applicants.",
  },
  {
    metric: "50%",
    label: "faster template generation",
    detail:
      "Built a tool at Agoda that migrated 250+ email templates from Scala/FreeMarker to React components.",
  },
  {
    metric: "45 → 80",
    label: "Lighthouse mobile score",
    detail: "Mobile LCP improved ~40% for Academy Sports + Outdoors.",
  },
  {
    metric: "2 teams",
    label: "adopted the design system",
    detail:
      "Design-system modules at Goldman Sachs, plus design-system components adopted at Academy.",
  },
];

export const skills = [
  {
    group: "Frontend",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Redux", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    group: "Architecture",
    items: [
      "Design systems",
      "Frontend platform & monorepo (Turborepo)",
      "Headless CMS",
      "BFF",
      "API contracts",
      "Frontend system design",
      "ADRs & design docs",
    ],
  },
  {
    group: "Performance & quality",
    items: [
      "Core Web Vitals",
      "Lighthouse",
      "WebPageTest",
      "Dynatrace",
      "WCAG 2.1 AA",
      "TDD (Jest, React Testing Library)",
    ],
  },
  {
    group: "APIs & tooling",
    items: [
      "Node.js",
      "Express.js",
      "GraphQL",
      "REST",
      "AWS Lambda",
      "Git",
      "Webpack",
      "Jenkins",
      "CI/CD",
    ],
  },
];

export const education = {
  degree: "B.Tech, Computer Science and Engineering",
  school: "Government Engineering College, Wayanad | Kannur University",
  years: "2009 – 2013",
};

export const experiences: Record<string, Experience> = {
  dataflow: {
    title: "Dataflow",
    subTitle: "via Nineleaps",
    image: dataflow,
    barChartContentList: [
      { label: "Next.js | React", percentage: 25 },
      { label: "BFF architecture", percentage: 25 },
      { label: "TypeScript | Node.js", percentage: 20 },
      { label: "AWS Lambda | DynamoDB", percentage: 20 },
      { label: "CloudWatch", percentage: 10 },
    ],
    optionalBarItems: [
      { label: "Hands-on development", percentage: 50 },
      { label: "Architecture", percentage: 25 },
      { label: "Production support", percentage: 15 },
      { label: "Mentoring", percentage: 10 },
    ],
    exp: [
      `Principal Engineer – Frontend / BFF · Sep 2025 – Sep 2026 · Bengaluru. Appreciated for technology expertise.`,
      `Designed and built the Backend-for-Frontend (a Next.js API layer on AWS Lambda) for core credential-verification journeys: application submission, document upload, status tracking and report download. It serves 1M+ applicants a year across 200+ countries.`,
      `Co-led the BFF re-architecture from per-page route handlers to a modular, domain-based layer with shared validation, standard error contracts and response caching, reducing duplicated BFF code ~40%. Parallelised microservice calls, batched downstream requests, enabled keep-alive connection pooling and trimmed payloads, cutting p95 API latency ~35%.`,
      `Wrote design docs for the application-tracking, document-upload and payments modules, covering API contracts, DynamoDB access patterns (single-table design, GSIs) and pagination. Designed audit logging for applicant data access to support ISO-certified compliance, and hardened login, session handling and role-based access.`,
      `Built an on-call debugging toolkit (saved CloudWatch Logs Insights queries, correlation-ID tracing across 10 Lambda functions, an error dashboard) that cut mean time to resolve incidents from ~2 hours to ~45 minutes. Permanent fixes for recurring failures reduced repeat P1/P2 incidents ~30% quarter over quarter. Mentored 3 engineers.`,
      `Technologies: Next.js, React, TypeScript, Node.js, AWS Lambda, DynamoDB, API Gateway, CloudWatch Logs Insights.`,
    ],
  },
  agoda: {
    title: "Agoda",
    subTitle: "Booking Holdings",
    image: agoda,
    barChartContentList: [
      { label: "React | TypeScript", percentage: 30 },
      { label: "Kotlin | Scala", percentage: 25 },
      { label: "Kafka", percentage: 15 },
      { label: "SQL | Hadoop", percentage: 15 },
      { label: "FreeMarker | Iterable", percentage: 15 },
    ],
    optionalBarItems: [
      { label: "Hands-on development", percentage: 80 },
      { label: "Migration lead", percentage: 20 },
    ],
    exp: [
      `Senior Software Engineer – Full Stack · Nov 2024 – Apr 2025 · Remote. Appreciated for frontend technology knowledge.`,
      `Led the migration of 250+ email templates from a legacy Scala and FreeMarker generator to reusable React components. Built an automated conversion tool that turned legacy templates into React components with shared partials, replacing manual rewrites and cutting template-generation time by 50%.`,
      `Delivered features across React/TypeScript frontends and Kotlin/Scala services using the BFF pattern for Agoda's partner and campaign tools. Designed Kafka event producers for booking and search-behaviour events that trigger personalised marketing emails to millions of travellers.`,
      `Integrated the Partner Mail Engine (PME) and Iterable to automate campaigns end to end, from event to audience to send. Built lifecycle campaigns (abandoned cart, abandoned search, booking confirmation, promotional and engagement) using SQL and Hadoop for audience segmentation.`,
      `Technologies: React, TypeScript, Kotlin, Scala, Kafka, SQL, Hadoop, FreeMarker, Iterable.`,
    ],
  },
  academy: {
    title: "Academy",
    subTitle: "Publicis Sapient",
    image: sapient,
    barChartContentList: [
      { label: "React | Redux", percentage: 30 },
      { label: "Contentstack | AEM", percentage: 20 },
      { label: "Web performance", percentage: 20 },
      { label: "Node.js | Express", percentage: 15 },
      { label: "GTM | Monetate", percentage: 15 },
    ],
    optionalBarItems: [
      { label: "Hands-on development", percentage: 45 },
      { label: "Tech lead", percentage: 40 },
      { label: "Project management", percentage: 15 },
    ],
    exp: [
      `Senior Associate Experience Technology · Publicis Sapient · Oct 2018 – Oct 2024. Best Employee Award for this programme.`,
      `Led a 5-member POD owning the homepage, cart, analytics and site performance for an e-commerce platform with 14 million monthly visitors. Drove Architecture Review Board sessions with client stakeholders and vendors on the headless CMS, cart and analytics modules.`,
      `Led the AEM → Contentstack migration. Designed the headless CMS architecture and a reusable CMS component framework that let business teams publish pages without an engineering release, cutting page launch time from 3 days to 4 hours.`,
      `Led site performance work with Lighthouse, WebPageTest and Dynatrace (code splitting, image optimisation, third-party script control), improving mobile LCP ~40% and raising the Lighthouse mobile score from 45 to 80.`,
      `Built the analytics and personalisation integration with Monetate, Kibo and Google Tag Manager, lifting click-through / conversion ~8%. Built UI library components used across 40–50 pages, automated Jenkins and Docker workflows that saved the POD ~10 hours a week, and mentored the POD's 5 engineers.`,
      `Technologies: React, Redux, Node.js, Express.js, Contentstack, AEM, GTM, Monetate, Kibo, Jenkins, Docker.`,
    ],
  },
  goldmanSachs: {
    title: "Goldman Sachs",
    subTitle: "Publicis Sapient",
    image: sapient,
    barChartContentList: [
      { label: "React", percentage: 35 },
      { label: "Design system", percentage: 30 },
      { label: "Jest | RTL", percentage: 20 },
      { label: "Turborepo", percentage: 15 },
    ],
    optionalBarItems: [
      { label: "Hands-on development", percentage: 70 },
      { label: "Design-system lead", percentage: 30 },
    ],
    exp: [
      `Publicis Sapient programme for a global investment banking, securities and investment management firm.`,
      `Built enterprise UIs for an internal investment and operations platform. Led development of core design-system modules (data grid, form controls, overlays), published as versioned packages from a Turborepo monorepo and adopted by 2 product teams.`,
      `Followed test-driven development with Jest and React Testing Library and built-in accessibility checks, holding 90% test coverage on shared components. Worked with design and product teams to turn UX guidelines into design tokens and reusable components, and reviewed contributions from other teams.`,
      `Technologies: React, Turborepo, Jest, React Testing Library, design tokens.`,
    ],
  },
  tcp: {
    title: "Children's Place",
    subTitle: "Publicis Sapient",
    image: sapient,
    barChartContentList: [
      { label: "React | Redux", percentage: 40 },
      { label: "GTM | Analytics", percentage: 35 },
      { label: "HTML & CSS", percentage: 25 },
    ],
    optionalBarItems: [{ label: "Hands-on development", percentage: 100 }],
    exp: [
      `Publicis Sapient programme for The Children's Place, a major online seller of kids' apparel.`,
      `Led analytics improvements: redesigned the GTM data layer and fixed tracking gaps across PDP, cart and checkout, improving data accuracy for 35 key funnel events. Worked extensively with Google Analytics.`,
      `Designed and built reusable UI library components adopted across 40–50 pages and features.`,
      `Technologies: React, Redux, Google Tag Manager, Google Analytics.`,
    ],
  },
  mgm: {
    title: "MGM",
    subTitle: "Publicis Sapient",
    image: sapient,
    barChartContentList: [
      { label: "React | Redux", percentage: 35 },
      { label: "GraphQL | Node.js", percentage: 25 },
      { label: "Accessibility", percentage: 20 },
      { label: "MongoDB", percentage: 10 },
      { label: "Redux-Saga", percentage: 10 },
    ],
    optionalBarItems: [
      { label: "Hands-on development", percentage: 80 },
      { label: "Module owner", percentage: 20 },
    ],
    exp: [
      `Publicis Sapient programme: online booking for MGM hotels and resorts. Innovator Award in Emerging Tech.`,
      `Owned the room-booking module end to end: designed and built the three-step flow (search → room and rate selection → checkout) for MGM's hotel and resort portfolio.`,
      `Designed a reusable date-range booking module with live availability, nightly pricing, minimum-stay rules and keyboard navigation, reused across 4 properties. Led accessibility remediation of the booking journey to WCAG 2.1 AA, resolving 60 issues.`,
      `Built Node.js/Express GraphQL resolvers backed by MongoDB to aggregate room, rate and offer data for the booking UI.`,
      `Technologies: React, Redux, Redux-Saga, Node.js, Express.js, GraphQL, MongoDB.`,
    ],
  },
  ceat: {
    title: "CEAT Tyres",
    subTitle: "Accenture",
    image: accenture,
    barChartContentList: [
      { label: "Angular", percentage: 30 },
      { label: "React | MobX", percentage: 25 },
      { label: "SIMATIC IT", percentage: 25 },
      { label: "OData", percentage: 20 },
    ],
    optionalBarItems: [
      { label: "Hands-on development", percentage: 60 },
      { label: "Tech lead", percentage: 40 },
    ],
    exp: [
      `Senior Application Developer · Accenture · May 2015 – Sep 2018. Innovators Award for this programme; internal CMS prototype selected for adoption by Accenture.`,
      `Led a 3-member frontend team and ran technical discussions with Siemens and other vendors. Built the manufacturing execution system (MES) from scratch on Siemens SIMATIC IT, digitising shop-floor production tracking for 3 plant lines.`,
      `Integrated the MES with ERP and legacy monolithic systems through OData REST APIs.`,
      `Technologies: Siemens SIMATIC IT, Angular, React, MobX, OData.`,
    ],
  },
};
