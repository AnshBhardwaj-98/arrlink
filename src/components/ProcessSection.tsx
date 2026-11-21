import { ArrowUpRight } from "lucide-react";

const steps = [
  { title: "Get on the same page", description: "We listen, ask questions, and map out what success looks like for your business." },
  { title: "Make a clear plan", description: "Together, we define the scope, design the experience, and agree on the priorities." },
  { title: "Build. Share. Improve.", description: "Working software, regular demos, and honest feedback keep you involved as we build." },
  { title: "Launch and keep growing", description: "We test, ship, and help you plan what comes next. A launch is a beginning." },
];

export default function ProcessSection() {
  return (
    <section id="process" className="wrap section-gap">
      <div className="split-head on-canvas reveal">
        <p className="dot-label">How we work</p>
        <h2>Less complicated. More collaborative. A team that’s in it with you.</h2>
      </div>
      <ol className="process-grid reveal">
        {steps.map((s, i) => (
          <li key={s.title}>
            <span className="step-number">0{i + 1}<ArrowUpRight size={18} aria-hidden="true" /></span>
            <h3>{s.title}</h3>
            <p>{s.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
