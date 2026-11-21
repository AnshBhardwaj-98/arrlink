import { Cloud, Code2, Database, Server, Smartphone, Sparkles } from "lucide-react";

// Examples of what we work with, not a fixed menu: we adopt whatever stack the product already uses.
const groups = [
  { icon: Code2, title: "Web front ends", description: "Customer portals, dashboards, marketing sites and web apps.", tools: ["React", "Next.js", "Vue", "Angular", "Svelte", "TypeScript", "WordPress"] },
  { icon: Smartphone, title: "Mobile apps", description: "Native and cross-platform apps for iOS and Android.", tools: ["React Native", "Flutter", "Swift", "Kotlin"] },
  { icon: Server, title: "Backends & APIs", description: "Business logic, APIs, background jobs and integrations.", tools: ["Node.js", "Python", "Go", "Java", "PHP", ".NET", "Ruby"] },
  { icon: Database, title: "Databases", description: "Relational, document, cache and search data stores.", tools: ["MySQL", "PostgreSQL", "MongoDB", "SQL Server", "Redis", "Firebase", "Elasticsearch"] },
  { icon: Cloud, title: "Cloud & DevOps", description: "Hosting, deployment pipelines and infrastructure.", tools: ["AWS", "Google Cloud", "Azure", "Vercel", "Docker", "Kubernetes", "CI/CD"] },
  { icon: Sparkles, title: "AI & data", description: "AI assistants, agents, document workflows and data pipelines.", tools: ["OpenAI", "Claude", "Gemini", "Open-source LLMs", "LangChain", "Vector databases"] },
];

export default function TechnologySection() {
  return (
    <section id="technology" className="wrap section-gap">
      <div className="panel reveal">
        <div className="split-head">
          <p className="dot-label">Technology</p>
          <h2>Any stack, any platform. We work with the technology your product needs.</h2>
        </div>
        <div className="technology-grid">
          {groups.map(({ icon: Icon, title, description, tools }) => (
            <article className="technology-card" key={title}>
              <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{description}</p>
              <ul className="technology-tags">{tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
            </article>
          ))}
        </div>
        <p className="section-footnote">These are examples, not limits. Already have a codebase? We’ll work in the languages, frameworks and databases you already use, or recommend the right ones for a new build.</p>
      </div>
    </section>
  );
}
