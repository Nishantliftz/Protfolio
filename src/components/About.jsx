export default function About() {
  return (
    <div className="reveal space-y-6" data-reveal>
      <p className="text-sm uppercase tracking-[0.2em] text-neon-cyan">About</p>
      <h2 className="font-display text-3xl sm:text-4xl">Designing for humans, engineering for scale.</h2>
      <p className="max-w-3xl text-lg text-muted">
        I bridge design and engineering to ship experiences that feel polished, intentional, and fast. From building design systems and component libraries to optimizing bundles and accessibility, I enjoy sweating the details while keeping delivery pragmatic.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {[
          'Inclusive, semantic HTML with ARIA-first thinking.',
          'Lean animations that respect motion preferences.',
          'Performance budgets, profiling, and observability.',
          'Collaboration across product, design, and research.',
        ].map(item => (
          <div key={item} className="glass card-hover p-4 text-muted">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

