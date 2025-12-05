import { experiences } from '../data';

export default function Experience() {
  return (
    <div className="space-y-6">
      <div className="reveal space-y-3" data-reveal>
        <p className="text-sm uppercase tracking-[0.2em] text-neon-cyan">Experience</p>
        <h2 className="font-display text-3xl sm:text-4xl">Timeline</h2>
      </div>
      <div className="relative timeline space-y-6">
        {experiences.map(exp => (
          <article key={exp.company} className="reveal timeline-item glass card-hover p-5" data-reveal>
            <span className="timeline-dot" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xl font-semibold">{exp.role}</h3>
                <span className="text-sm text-muted">{exp.period}</span>
              </div>
              <p className="text-muted">{exp.company}</p>
              <p className="pt-2 text-muted">{exp.summary}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

