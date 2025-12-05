import { useMemo, useState } from 'react';
import { projects as projectData } from '../data';

const uniqueTags = ['All', ...Array.from(new Set(projectData.flatMap(p => p.tags)))];

export default function Projects() {
  const [tag, setTag] = useState('All');

  const filtered = useMemo(() => {
    if (tag === 'All') return projectData;
    return projectData.filter(project => project.tags.includes(tag));
  }, [tag]);

  return (
    <div className="space-y-8">
      <div className="reveal space-y-3" data-reveal>
        <p className="text-sm uppercase tracking-[0.2em] text-neon-cyan">Projects</p>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-3xl sm:text-4xl">Selected builds</h2>
          <div className="flex flex-wrap gap-2">
            {uniqueTags.map(t => (
              <button
                key={t}
                className={`filter-chip ${t === tag ? 'active' : ''}`}
                aria-pressed={t === tag}
                onClick={() => setTag(t)}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {filtered.map(project => (
          <article key={project.title} className="reveal glass card-hover overflow-hidden" data-reveal>
            <div className="relative h-56 overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out will-change-transform hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60" />
              <div className="absolute left-4 top-4 inline-flex gap-2">
                {project.tags.map(tagName => (
                  <span key={tagName} className="rounded-full bg-black/50 px-3 py-1 text-xs font-semibold text-white">
                    {tagName}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-3 p-5">
              <h3 className="text-xl font-semibold">{project.title}</h3>
              <p className="text-muted">{project.description}</p>
              <div className="flex items-center gap-3 pt-2">
                <a href={project.link} className="btn text-sm" aria-label={`Open ${project.title}`}>
                  Open
                </a>
                <span className="text-xs uppercase tracking-[0.2em] text-muted">Case study</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

