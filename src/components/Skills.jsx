import { skills } from '../data';

export default function Skills() {
  return (
    <div className="space-y-6">
      <div className="reveal space-y-3" data-reveal>
        <p className="text-sm uppercase tracking-[0.2em] text-neon-cyan">Skills</p>
        <h2 className="font-display text-3xl sm:text-4xl">Core capabilities</h2>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4">
        {skills.map(skill => (
          <div
            key={skill.name}
            className="skill-card reveal glass flex flex-col items-center gap-3 p-5 text-center card-hover focus-within:outline-none"
            data-reveal
            tabIndex={0}
            aria-label={`${skill.name} proficiency ${skill.level} percent`}
          >
            <div className="skill-ring" style={{ '--value': skill.level / 100, '--ring-color': skill.color }}>
              <span className="skill-value">{skill.level}%</span>
            </div>
            <p className="text-lg font-semibold">{skill.name}</p>
            <p className="text-muted text-sm">Continuously improving</p>
          </div>
        ))}
      </div>
    </div>
  );
}

