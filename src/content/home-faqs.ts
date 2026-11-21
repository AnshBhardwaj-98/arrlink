import type { FAQ } from "./services";

/** Homepage FAQ. Every answer restates commitments already made elsewhere on the site. */
export const homeFaqs: FAQ[] = [
  { q: "What does ArrLink build?", a: "Custom software, web applications, SaaS products, MVPs and AI-powered workflows: customer portals, internal dashboards, CRM and ERP integrations, support assistants and document automation." },
  { q: "Do you work with startups as well as established businesses?", a: "Yes. We help founders and small product teams launch a focused first release, and we help businesses with a live platform fix slow workflows, add missing features and connect difficult integrations." },
  { q: "Can you work on an existing codebase?", a: "Yes. We can review the architecture of your current application and work with the stack that makes sense for your next release, rather than starting over." },
  { q: "How do you work with US teams across time zones?", a: "Share your time zone and preferred meeting hours. Before kickoff we agree on a communication window, written updates and review milestones." },
  { q: "What do we agree on before work starts?", a: "A written scope covering deliverables, USD pricing, payment milestones, code ownership and support. The proposal is where we agree on those details." },
  { q: "What happens after launch?", a: "We test, ship and help you plan what comes next, with maintainable code and useful documentation so your product can keep growing." },
];
