import { ArrowRight } from "lucide-react";
import { projects, type Project } from "@/content/projects";

const labels: Record<string, string> = { "conectdesk": "ConectDesk", "manufacturing-platform": "Connected operations", "krinos-ai": "Krinos AI", "mythyaverse-ecg": "Signal → insight", "sharda-fake-reviews": "Logs, not looks." };
const symbols = ["✷", "↗", "⌘"];

export const ProjectCard = ({ p, index }: { p: Project; index: number }) => (
  <article className="work-row reveal">
    <div className="work-info">
      <p className="dot-label">{p.client} · {p.category}</p>
      <h3>{p.title.split(" — ")[0]}</h3>
      <p>{p.description}</p>
      <div className="work-stack">{p.stack.map(s => <span key={s}>{s}</span>)}</div>
      {p.href && <a href={p.href} target="_blank" rel="noopener noreferrer" className="text-link">Visit {p.hrefLabel ?? "project"} <ArrowRight size={17} /></a>}
    </div>
    <div className={`work-visual tone-${index % 3}`} aria-hidden="true">
      <div className="project-window">
        <div className="window-bar"><i /><i /><i /><span>{p.category}</span></div>
        <div className="project-graphic">
          <span className="graphic-symbol">{symbols[index % 3]}</span>
          <strong>{labels[p.id] ?? p.client}</strong>
          <div className="graphic-lines"><i /><i /><i /></div>
        </div>
      </div>
      <span className="visual-caption">PROJECT ILLUSTRATION</span>
    </div>
  </article>
);

export default function ProjectsSection() {
  return (
    <section id="work" className="wrap section-gap">
      <div className="split-head on-canvas reveal">
        <p className="dot-label">Selected work</p>
        <h2>Ideas made real — client projects and our own product, <span className="font-serif">ConectDesk.</span></h2>
      </div>
      <div className="panel">
        <div className="work-list">
          {projects.map((p, i) => <ProjectCard key={p.id} p={p} index={i} />)}
        </div>
      </div>
    </section>
  );
}
